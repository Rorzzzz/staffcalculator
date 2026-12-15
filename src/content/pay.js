// Page content: Pay.
export default {
  'hourly-rate-calculator': {
    lead: 'To turn a salary into an hourly rate, divide by the weeks in a year and then by the hours worked each week. To go the other way, multiply.',
    formula: { expr: 'annual salary ÷ 52 ÷ hours per week', note: 'Hourly to salary: hourly rate × hours per week × 52. Change the weeks if paid for fewer.' },
    example: { text: 'A £30,000 salary at 37.5 hours a week: £30,000 ÷ 52 = £576.92 a week; ÷ 37.5 = £15.38 an hour.', value: '£15.38', unit: 'an hour' },
    rulesTitle: 'Salary and hourly pay.',
    sections: [
      { h: 'Why 52 weeks?', body: ['Salaried staff are paid for every week, including paid holiday, so divide by 52. If someone is only paid for the weeks they work (like a contractor), use the weeks actually worked instead.'] },
      { h: 'Check against the minimum wage', body: ['The hourly rate must not fall below the National Minimum Wage for the worker’s age: £12.71 for 21 and over from 1 April 2026, rising to £13.21 from 1 April 2027. ([GOV.UK – Minimum wage rates](https://www.gov.uk/national-minimum-wage-rates))'] },
      { h: 'Gross, not take-home', body: ['These figures are before tax, National Insurance and pension. Take-home pay depends on your tax code and deductions.'] },
    ],
    faqs: [
      { q: 'How do I convert my salary to an hourly rate?', a: 'Divide your annual salary by 52, then by your weekly hours. £25,000 at 40 hours = £12.02 an hour.' },
      { q: 'What is £30,000 a year per hour?', a: 'About £15.38 an hour at 37.5 hours a week, or £14.42 at 40 hours.' },
      { q: 'How many working hours are in a year?', a: '52 weeks × weekly hours: 1,950 hours at 37.5 hours a week, 2,080 at 40 hours.' },
      { q: 'Does the hourly rate include holiday pay?', a: 'For salaried staff, yes – the salary already covers paid holiday. Hourly workers get holiday pay separately.' },
    ],
  },

  'pro-rata-salary-calculator': {
    lead: 'A pro rata salary is the full-time salary scaled to the hours someone actually works. Part-time staff have the right to the same hourly pay as comparable full-timers.',
    formula: { expr: 'full-time salary × part-time hours ÷ full-time hours', note: 'The fraction (part-time ÷ full-time hours) is the FTE, e.g. 0.6.' },
    example: { text: 'A £30,000 full-time job is 37.5 hours a week. Rob works 22.5 hours: £30,000 × 22.5 ÷ 37.5 = £18,000 a year (0.6 FTE), £1,500 a month.', value: '£18,000', unit: 'a year' },
    rulesTitle: 'Pro rata pay rules.',
    sections: [
      { h: 'Equal treatment', body: ['Part-time workers must not be treated less favourably than comparable full-time workers – including pay rates, pensions, holidays, training and promotion. ([GOV.UK – Part-time workers’ rights](https://www.gov.uk/part-time-worker-rights))'] },
      { h: 'Days or hours', body: ['If all days are the same length you can use days (e.g. 3 ÷ 5 = 0.6). If not, hours are more accurate.'] },
      { h: 'Holiday', body: ['Part-timers’ holiday is pro rata too. See the [part time holiday calculator](/part-time-holiday-calculator).'] },
    ],
    faqs: [
      { q: 'What does pro rata salary mean?', a: 'The salary is shown as a full-time figure and scaled to your hours. “£30,000 pro rata” at 3 days a week is £18,000.' },
      { q: 'How do I calculate FTE?', a: 'Divide the hours worked by the full-time hours. 30 of 37.5 hours = 0.8 FTE.' },
      { q: 'Is pro rata salary before tax?', a: 'Yes, it’s gross pay before tax, National Insurance and pension.' },
      { q: 'Do part-timers pay less tax?', a: 'Not at a lower rate, but a lower salary means less of it is above the personal allowance, so the tax bill is smaller.' },
    ],
  },

  'overtime-calculator': {
    lead: 'Overtime is time worked beyond the hours in the contract. There’s no legal overtime rate – the contract sets it – but average pay must not fall below the minimum wage.',
    formula: { expr: 'overtime hours × hourly rate × multiplier', note: 'Time and a half = × 1.5, double time = × 2. Add basic pay for total pay.' },
    example: { text: 'Hannah earns £14 an hour for 40 hours, plus 5 hours at time and a half and 2 at double time. Basic £560 + £105 + £56 = £721.', value: '£721', unit: 'total pay' },
    rulesTitle: 'Overtime rules.',
    sections: [
      { h: 'No legal right to overtime pay', body: ['Employers don’t have to pay for overtime, but average pay for all hours worked must not fall below the National Minimum Wage. The contract usually says how overtime is paid. ([GOV.UK – Overtime](https://www.gov.uk/overtime-your-rights))'] },
      { h: 'Part-time workers', body: ['Part-timers usually only get overtime rates once they work beyond full-time hours, unless the contract says otherwise.'] },
      { h: 'Holiday pay', body: ['Regular overtime counts towards “normal” holiday pay for the first 4 weeks of leave. See the [holiday pay calculator](/holiday-pay-calculator).'] },
    ],
    faqs: [
      { q: 'What is time and a half?', a: 'Your normal hourly rate × 1.5. On £12 an hour, time and a half is £18.' },
      { q: 'Is overtime compulsory?', a: 'Only if your contract says so. Even then, you can’t be made to work more than an average 48 hours a week unless you’ve opted out.' },
      { q: 'Do I have to be paid for overtime?', a: 'Not by law, unless your contract says so – but your average pay across all hours must meet the minimum wage.' },
      { q: 'Can I get time off instead of overtime pay?', a: 'If your employer agrees. See the [TOIL calculator](/toil-calculator).' },
    ],
  },

  'minimum-wage-calculator': {
    lead: 'The minimum hourly rate depends on age and whether someone is an apprentice. Rates change on 1 April each year.',
    formula: { expr: 'pay for the period ÷ hours worked ≥ minimum rate', note: 'Compare the average hourly pay for the pay period with the rate for the worker’s age.' },
    example: { text: 'Alex is 19 and worked 100 hours this month for £1,000 – £10 an hour. The 18 to 20 rate is £10.85, so the minimum is £1,085: £85 short.', value: '£85', unit: 'underpaid' },
    rulesTitle: 'Minimum wage rules.',
    sections: [
      { h: 'Rates', body: ['From 1 April 2026: £12.71 (21 and over, the National Living Wage), £10.85 (18 to 20), £8 (under 18) and £8 (apprentice). From 1 April 2027: £13.21, £11.27, £8.31 and £8.31. ([GOV.UK – Rates](https://www.gov.uk/national-minimum-wage-rates))'] },
      { h: 'Apprentices', body: ['Apprentices get the apprentice rate if they’re under 19, or 19 or over and in the first year of their apprenticeship. After that they get the rate for their age. GOV.UK’s example: a 21-year-old apprentice in their first year gets at least £8; after the first year, at least £12.71.'] },
      { h: 'What counts', body: ['Check the average over the pay reference period. Things like tips, some allowances and expenses don’t count towards minimum wage pay, and some deductions can take pay below it. Ask Acas if unsure.'] },
    ],
    faqs: [
      { q: 'What is the minimum wage in 2026/27?', a: '£12.71 an hour for 21 and over, £10.85 for 18 to 20, and £8 for under 18s and apprentices, from 1 April 2026.' },
      { q: 'What is the minimum wage from April 2027?', a: '£13.21 for 21 and over, £11.27 for 18 to 20, and £8.31 for under 18s and apprentices.' },
      { q: 'What’s the difference between the National Living Wage and the National Minimum Wage?', a: 'The National Living Wage is the minimum for people aged 21 and over. The National Minimum Wage is the minimum for younger workers.' },
      { q: 'Is the minimum wage higher in London?', a: 'No. The legal minimum is the same everywhere in the UK, London included. The London Living Wage is a separate, voluntary rate set by the Living Wage Foundation: employers only have to pay it if they’ve signed up to it or it’s in the contract.' },
      { q: 'What can I do if I’m paid less than the minimum wage?', a: 'Talk to your employer first. If that doesn’t work, contact Acas or complain to HMRC. Employers must pay back arrears.' },
    ],
  },

  'day-rate-calculator': {
    lead: 'Contractors are paid only for the days they work, so a day rate has to cover holidays, bank holidays, sickness and gaps between contracts.',
    formula: { expr: 'day rate × days per week × weeks worked per year', note: 'Salary to day rate: salary ÷ working days in the year (260 for 5 days × 52 weeks).' },
    example: { text: 'A £400 day rate, 5 days a week, 46 weeks a year (allowing 6 weeks off): £400 × 5 × 46 = £92,000 a year.', value: '£92,000', unit: 'a year' },
    rulesTitle: 'Day rates explained.',
    sections: [
      { h: 'Choosing the weeks', body: ['Employees get at least 5.6 weeks’ paid holiday. Contractors often use 44–46 working weeks to allow for holiday, bank holidays and time between contracts. ([GOV.UK – Holiday entitlement](https://www.gov.uk/holiday-entitlement-rights/entitlement))'] },
      { h: 'Comparing with a job', body: ['A salary comes with paid holiday, sick pay, pension contributions and employer National Insurance. A day rate needs to be higher than salary ÷ 260 to match.'] },
    ],
    faqs: [
      { q: 'How do I convert a day rate to salary?', a: 'Multiply by the days you’ll work a year. £350 × 5 × 46 = £80,500.' },
      { q: 'How many working days are in a year?', a: 'About 260 weekdays (52 × 5). Take off 8 bank holidays and 20 days’ leave and you get around 232.' },
      { q: 'How do I work out a day rate from a salary?', a: 'Divide the salary by 260 for a like-for-like daily rate, or by the days you actually expect to work.' },
      { q: 'Is a day rate before tax?', a: 'Yes. Day rates are quoted before tax and, for limited companies, before company costs.' },
    ],
  },

  'redundancy-calculator': {
    lead: 'Employees with 2 years’ service usually get statutory redundancy pay. It depends on age, years of service and weekly pay, with a cap on both.',
    formula: { expr: 'weeks’ pay due × weekly pay (max £751)', note: 'For each full year: ½ week under 22, 1 week at 22–40, 1½ weeks at 41+. Max 20 years, max £22,530 (redundancy on or after 6 April 2026).' },
    example: { text: 'Ravi is 30 with 10 full years’ service on £500 a week. 2 years when he was under 22 (½ week each) and 8 years at 22+ (1 week each): 9 weeks × £500 = £4,500.', value: '£4,500', unit: 'statutory redundancy pay' },
    rulesTitle: 'Statutory redundancy pay rules.',
    sections: [
      { h: 'How is redundancy pay calculated?', body: ['Statutory redundancy pay counts each full year of service, going back from the date the job ends, up to 20 years:', '- Half a week’s pay for each full year you were under 22.', '- One week’s pay for each full year you were 22 or older, but under 41.', '- One and a half weeks’ pay for each full year you were 41 or older.', 'Length of service is capped at 20 years. If made redundant on or after 6 April 2026, weekly pay is capped at £751 and the maximum is £22,530. ([GOV.UK – Redundancy pay](https://www.gov.uk/redundancy-your-rights/redundancy-pay))'] },
      { h: 'Weekly pay', body: ['Weekly pay is the average earned per week over the 12 weeks before the day you got your redundancy notice.'] },
      { h: 'Who doesn’t get it', body: ['You’re not entitled if your employer offers to keep you on or offers suitable alternative work that you refuse without good reason. Some groups, such as Crown servants, the armed forces and police, are excluded.'] },
      { h: 'Is redundancy pay taxable?', body: ['The first £30,000 of redundancy pay is tax-free. That limit covers statutory and any extra redundancy pay from the employer together; anything above £30,000 is taxed as normal income. Pay in lieu of notice, holiday pay and any wages owed are taxed as normal, whatever the total. ([GOV.UK – Redundancy: your rights](https://www.gov.uk/redundancy-your-rights), [HMRC – £30,000 threshold](https://www.gov.uk/hmrc-internal-manuals/employment-income-manual/eim13505))'] },
    ],
    faqs: [
      { q: 'How much redundancy pay will I get?', a: 'Enter your age, full years of service and weekly pay above. It’s up to 1.5 weeks’ pay per year of service, capped at £751 a week and 20 years.' },
      { q: 'What is the maximum statutory redundancy pay?', a: '£22,530 for redundancies on or after 6 April 2026 (30 weeks × £751).' },
      { q: 'Do I get redundancy pay with less than 2 years’ service?', a: 'Not statutory redundancy pay, though your contract might give some. You still get notice pay and holiday pay.' },
      { q: 'How long do I have to claim?', a: '6 months from the date your job ends.' },
    ],
  },

  'notice-period-calculator': {
    lead: 'Employers must give at least the statutory minimum notice or the notice in the contract, whichever is longer. Employees must give at least a week once they’ve worked there a month.',
    formula: { expr: '1 week per full year of service (2–12 years)', note: '1 month to 2 years: 1 week. 12+ years: 12 weeks. Notice runs from the day after it’s given.' },
    example: { text: 'GOV.UK’s example: an employee starts on 7 October 2025 and is given notice on 21 September 2026. With under 2 years’ service they get 1 week, so employment ends on 28 September 2026.', value: '28 Sep', unit: '2026 end date' },
    rulesTitle: 'Notice period rules.',
    sections: [
      { h: 'Statutory minimum notice from the employer', body: ['- 1 week if employed between 1 month and 2 years.', '- 1 week for each full year if employed between 2 and 12 years.', '- 12 weeks if employed 12 years or more.', 'The contract can give more, but not less. Notice isn’t needed for gross misconduct. ([GOV.UK – Notice periods](https://www.gov.uk/dismissal/notice-periods-payments))'] },
      { h: 'Notice from the employee', body: ['Employees must give at least a week’s notice if they’ve been in the job more than a month, or what the contract says. Notice usually runs from the start of the day after it’s handed in. ([GOV.UK – Giving notice](https://www.gov.uk/handing-in-your-notice/giving-notice))'] },
      { h: 'Pay in lieu and garden leave', body: ['Employers can sometimes pay notice instead of having it worked (pay in lieu) or ask you to stay at home on full pay (garden leave) – check the contract.'] },
    ],
    faqs: [
      { q: 'How much notice do I need to give?', a: 'At least 1 week if you’ve worked there over a month, or longer if your contract says so.' },
      { q: 'How much notice does my employer have to give?', a: '1 week up to 2 years’ service, then 1 week per full year, up to 12 weeks – or the contract notice if longer.' },
      { q: 'Does my notice period include weekends?', a: 'Yes. Notice is counted in calendar weeks, so weekends and bank holidays are included.' },
      { q: 'Can I take holiday during my notice period?', a: 'Often yes, if your employer agrees. Your employer can also require you to use holiday during notice, or pay you for untaken holiday.' },
    ],
  },

  'pay-rise-calculator': {
    lead: 'A pay rise can be quoted as a percentage or as a new salary. This shows both, plus the extra per month and week before tax.',
    formula: { expr: 'new salary = current salary × (1 + rise % ÷ 100)', note: 'Rise % = (new − current) ÷ current × 100.' },
    example: { text: 'A 4% rise on £30,000: £30,000 × 1.04 = £31,200. That’s £1,200 more a year, £100 a month.', value: '£31,200', unit: 'new salary' },
    rulesTitle: 'Pay rises explained.',
    sections: [
      { h: 'Gross vs take-home', body: ['Figures here are before tax and National Insurance. Take-home rises by less, depending on your tax band.'] },
      { h: 'Minimum wage increases', body: ['If your hourly pay is at or near the minimum wage, it must rise when the rates change on 1 April. From 1 April 2027 the National Living Wage is £13.21. ([GOV.UK](https://www.gov.uk/national-minimum-wage-rates))'] },
      { h: 'Real-terms pay', body: ['To see if a rise beats inflation, compare the percentage with the current inflation rate (CPI from the Office for National Statistics).'] },
    ],
    faqs: [
      { q: 'How do I calculate a percentage pay rise?', a: 'Subtract your old salary from your new one, divide by the old salary and multiply by 100. £30,000 → £31,500 is a 5% rise.' },
      { q: 'How much is a 3% pay rise on £25,000?', a: '£750 a year, taking pay to £25,750 – about £62.50 a month before tax.' },
      { q: 'Is a pay rise a legal right?', a: 'No, except where pay must rise to meet the new minimum wage or the contract promises one.' },
      { q: 'Does a pay rise change my holiday pay?', a: 'Yes. Holiday pay is based on normal pay, so it rises with your pay.' },
    ],
  },

  'average-weekly-earnings-calculator': {
    lead: 'Average weekly earnings (AWE) decide statutory sick, maternity, paternity, adoption and shared parental pay. They’re worked out over the “relevant period”, usually 8 weeks.',
    formula: { expr: 'monthly-paid: (total ÷ months) × 12 ÷ 52', note: 'Weekly-paid: total pay in the relevant period ÷ number of weeks (usually 8).' },
    example: { text: 'Maya is paid £2,000 a month and got 2 payments in the relevant period. (£4,000 ÷ 2) × 12 ÷ 52 = £461.54 a week.', value: '£461.54', unit: 'a week' },
    rulesTitle: 'Average weekly earnings rules.',
    sections: [
      { h: 'The relevant period', body: ['For SMP the relevant period is the 8 weeks (at least) ending with the last payday on or before the Saturday of the qualifying week. Include all gross earnings paid in that period, including overtime, bonuses and statutory pay. ([GOV.UK – SMP eligibility](https://www.gov.uk/employers-maternity-pay-leave/eligibility-and-proof-of-pregnancy))'] },
      { h: 'The earnings threshold', body: ['To qualify for SMP, SPP, SAP and ShPP, AWE must be at least £129 a week in 2026/27 (£133 proposed from April 2027). From 6 April 2026 there’s no earnings threshold for SSP – low earners get 80% of AWE instead.'] },
      { h: 'Short service', body: ['Employees who have been paid for less than 8 weeks can still qualify for SSP; the employer averages the pay they have had. ([GOV.UK – SSP](https://www.gov.uk/employers-sick-pay/entitlement))'] },
    ],
    faqs: [
      { q: 'How are average weekly earnings calculated?', a: 'Add up gross pay in the relevant period and divide by the weeks it covers. For monthly pay: divide by the number of months, × 12, ÷ 52.' },
      { q: 'What counts as earnings?', a: 'Gross pay including overtime, bonuses, commission and statutory pay. Expenses don’t count.' },
      { q: 'What is the lower earnings limit for SMP?', a: '£129 a week in 2026/27, and £133 a week proposed for 2027/28.' },
      { q: 'Does a pay rise change AWE?', a: 'For SMP, a pay rise backdated into the relevant period or that comes into force during maternity leave can increase it.' },
    ],
  },
};
