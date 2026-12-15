// Extra page content (owner request 14 Dec 2026): search-style headings, one-line answers,
// situation guides and more FAQs. Merged over src/content/pay.js. Example figures are worked
// out with src/lib/calc/pay.js at 2026/27 rates.
const NMW = 'https://www.gov.uk/national-minimum-wage-rates';

export default {
  'hourly-rate-calculator': {
    howTitle: 'How to calculate an hourly rate from a salary.',
    rulesTitle: 'Hourly pay explained.',
    faqTitle: 'Hourly rate FAQs.',
    answer: 'To get an hourly rate from a salary, divide by 52 and then by the hours worked each week: £30,000 at 37.5 hours a week is £15.38 an hour.',
    guideTitle: 'Salary to hourly rate tables.',
    guide: [
      { h: 'What is my salary per hour?', body: ['At 37.5 hours a week (before tax):', '- £20,000 a year = **£10.26 an hour**', '- £25,000 a year = **£12.82 an hour**', '- £30,000 a year = **£15.38 an hour**', '- £35,000 a year = **£17.95 an hour**', '- £40,000 a year = **£20.51 an hour**', '- £50,000 a year = **£25.64 an hour**', 'At 40 hours a week the hourly rate is about 6% lower; at 35 hours about 7% higher.'] },
      { h: 'How do you turn an hourly rate into a salary?', body: ['Multiply the hourly rate by the hours worked each week, then by 52. The National Living Wage of £12.71 at 37.5 hours a week is £12.71 × 37.5 × 52 = **£24,784.50** a year; at 40 hours it’s **£26,436.80**.'] },
      { h: 'How do you work out monthly, weekly and daily pay?', body: ['- **Monthly:** annual salary ÷ 12. £30,000 = £2,500 a month.', '- **Weekly:** annual salary ÷ 52. £30,000 = £576.92 a week.', '- **Daily:** weekly pay ÷ days worked. £576.92 ÷ 5 = £115.38 a day.', 'Monthly pay varies slightly in reality because months have different numbers of working days, but salaried staff are normally paid the same each month.'] },
      { h: 'Should unpaid breaks count in the hourly rate?', body: ['Use the hours you’re actually paid for. If you’re at work 9:00 to 5:30 with an unpaid 30-minute lunch, that’s 8 paid hours a day, or 40 a week – not 42.5.'] },
      { h: 'Is my hourly rate above the minimum wage?', body: ['Your average hourly pay must be at least the minimum wage for your age: £12.71 for 21 and over from 1 April 2026, rising to £13.21 from 1 April 2027. Check with the [minimum wage calculator](/minimum-wage-calculator). ([GOV.UK](' + NMW + '))'] },
    ],
    faqs: [
      { q: 'What is the National Living Wage as a yearly salary?', a: '£24,784.50 at 37.5 hours a week or £26,436.80 at 40 hours, from 1 April 2026. From 1 April 2027 (£13.21) it’s £25,759.50 at 37.5 hours.' },
      { q: 'How many hours a year is full time?', a: 'Usually 1,950 hours (37.5 × 52) or 2,080 hours (40 × 52), including paid holiday.' },
      { q: 'Is £15 an hour a good salary?', a: '£15 an hour at 37.5 hours a week is £29,250 a year before tax – above the National Living Wage of £12.71.' },
    ],
  },

  'pro-rata-salary-calculator': {
    howTitle: 'How to calculate a pro rata salary.',
    rulesTitle: 'Pro rata salary rules in the UK.',
    faqTitle: 'Pro rata salary FAQs.',
    answer: 'Pro rata salary = full-time salary × hours worked ÷ full-time hours. £30,000 pro rata at 22.5 of 37.5 hours is £18,000 a year.',
    guideTitle: 'Pro rata salary examples.',
    guide: [
      { h: 'What is £30,000 pro rata?', body: ['On a 37.5-hour, 5-day full-time week:', '- 2 days (0.4 FTE): **£12,000**', '- 2.5 days (0.5 FTE): **£15,000**', '- 3 days (0.6 FTE): **£18,000**', '- 4 days (0.8 FTE): **£24,000**', 'Divide by 12 for monthly pay: 0.6 FTE is £1,500 a month before tax.'] },
      { h: 'How do you pro rata a salary for part of a year?', body: ['If someone starts part-way through the year, multiply the annual salary by the months they’ll work ÷ 12. Starting on 1 April on £30,000 until 31 December is £30,000 × 9 ÷ 12 = **£22,500** for that period. Many payrolls use calendar or working days instead of whole months for part-months.'] },
      { h: 'What does “£X FTE” mean in a job advert?', body: ['FTE means full-time equivalent. “£30,000 FTE, 3 days a week” means the full-time salary is £30,000 and you’ll get a pro rata share – £18,000 for 3 days of a 5-day week.'] },
      { h: 'Are pensions and benefits pro rata for part-timers?', body: ['Part-time staff should get the same benefits as comparable full-timers, pro rata – for example pension contributions on their actual pay and a pro rata share of allowances. Some benefits that can’t be divided, such as health insurance, should usually be given in full. ([GOV.UK – Part-time workers’ rights](https://www.gov.uk/part-time-worker-rights))'] },
      { h: 'Does a pro rata salary meet the minimum wage?', body: ['Divide the pro rata salary by 52 and by the weekly hours. £12,000 for 15 hours a week is £15.38 an hour – above the £12.71 National Living Wage. Check with the [minimum wage calculator](/minimum-wage-calculator).'] },
    ],
    faqs: [
      { q: 'How do I work out pro rata salary for a 4-day week?', a: 'Multiply the full-time salary by 0.8 (4 ÷ 5). £35,000 pro rata on a 4-day week is £28,000.' },
      { q: 'Is pro rata the same as FTE?', a: 'They’re linked. FTE is the fraction of full-time hours (like 0.6). The pro rata salary is the full-time salary × FTE.' },
      { q: 'Do part-time workers get the same hourly rate?', a: 'They should. Paying part-timers a lower hourly rate than comparable full-timers is less favourable treatment unless it can be objectively justified.' },
    ],
  },

  'overtime-calculator': {
    howTitle: 'How to calculate overtime pay.',
    rulesTitle: 'Overtime rules in the UK.',
    faqTitle: 'Overtime FAQs.',
    answer: 'Overtime pay = overtime hours × hourly rate × the overtime multiplier: time and a half is 1.5 and double time is 2. There’s no legal overtime rate – the contract sets it.',
    guideTitle: 'Overtime pay examples.',
    guide: [
      { h: 'How do you calculate overtime for salaried staff?', body: ['Work out the hourly rate first: salary ÷ 52 ÷ contracted weekly hours. £30,000 at 37.5 hours is £15.38 an hour. 4 hours at time and a half: £15.38 × 1.5 = £23.08 an hour, so **£92.31** of overtime.'] },
      { h: 'What is time and a half and double time on common rates?', body: ['- On £12.71 an hour: time and a half is **£19.07**, double time **£25.42**.', '- On £15 an hour: time and a half is **£22.50**, double time **£30**.', '- On £20 an hour: time and a half is **£30**, double time **£40**.'] },
      { h: 'Is unpaid overtime legal?', body: ['If overtime isn’t paid, divide total pay for the pay period by all the hours worked. If that’s below the [minimum wage](/minimum-wage-calculator), the employer must make up the difference. Someone paid £500 for a 37.5-hour week averages £13.33 an hour; if they work 3 unpaid extra hours, it drops to £12.35 – below the £12.71 National Living Wage.'] },
      { h: 'Does overtime count towards the 48-hour week?', body: ['Overtime counts towards working time. Workers can’t be made to work more than 48 hours a week on average (normally over 17 weeks) unless they’ve opted out in writing. Check with the [working time directive calculator](/working-time-calculator).'] },
      { h: 'Does overtime count towards holiday pay?', body: ['Regular overtime – compulsory, or voluntary but worked regularly – should be included in holiday pay for the first 4 weeks of leave each year. See the [holiday pay calculator](/holiday-pay-calculator).'] },
    ],
    faqs: [
      { q: 'How do I calculate time and a half?', a: 'Multiply your normal hourly rate by 1.5, then by the overtime hours. 6 hours at time and a half on £14 is £14 × 1.5 × 6 = £126.' },
      { q: 'Do part-timers get overtime rates?', a: 'Usually only after working more than full-time hours, unless the contract says otherwise.' },
      { q: 'Is overtime taxed more?', a: 'No. Overtime is taxed at the same rates as the rest of your pay, though a bigger payslip can push more of that month’s pay into a higher band.' },
    ],
  },

  'minimum-wage-calculator': {
    howTitle: 'How to check pay against the minimum wage.',
    rulesTitle: 'Minimum wage rules in the UK.',
    faqTitle: 'Minimum wage FAQs.',
    answer: 'From 1 April 2026 the minimum wage is £12.71 an hour for workers aged 21 and over, £10.85 for 18 to 20, and £8 for under-18s and apprentices. It rises to £13.21 for 21 and over on 1 April 2027.',
    guideTitle: 'Minimum wage in practice.',
    guide: [
      { h: 'What is the minimum wage per year and per week for a full-time job?', body: ['At £12.71 an hour (21 and over):', '- 37.5 hours a week: **£476.63 a week**, **£24,784.50 a year**', '- 40 hours a week: **£508.40 a week**, **£26,436.80 a year**', 'From 1 April 2027 at £13.21, 37.5 hours a week is £25,759.50 a year.'] },
      { h: 'How do you check a salary against the minimum wage?', body: ['Divide the pay for the pay reference period (a week or a month) by the hours worked in it. Include all working time, such as compulsory training and unpaid overtime. If the average is below the rate for the worker’s age, they’re underpaid.'] },
      { h: 'What doesn’t count as pay?', body: ['- Tips, gratuities and service charges.', '- Most allowances that aren’t part of basic pay, and the premium part of overtime pay (the extra above the basic rate).', '- Expenses and benefits in kind (except accommodation, up to a set limit).', 'Deductions or payments the worker makes for things connected to the job – such as uniforms or tools – can take their pay below the minimum wage too. ([GOV.UK – Minimum wage](https://www.gov.uk/national-minimum-wage))'] },
      { h: 'Who isn’t entitled to the minimum wage?', body: ['The self-employed, company directors without a contract of employment, volunteers and voluntary workers, and some family members living in the employer’s home aren’t entitled. Most workers are, including part-timers, casual and agency workers and trainees.'] },
      { h: 'What happens if an employer underpays?', body: ['HMRC enforces the minimum wage. Employers must pay back the arrears at current rates, can be fined up to 200% of the arrears and may be publicly named. Workers can complain to HMRC or get advice from Acas.'] },
    ],
    faqs: [
      { q: 'When does the minimum wage go up?', a: 'Every 1 April. The next rise is on 1 April 2027, when the National Living Wage becomes £13.21.' },
      { q: 'Does the minimum wage apply to apprentices?', a: 'Yes. Apprentices under 19, or in the first year of their apprenticeship, get at least the apprentice rate (£8 from April 2026). Others get the rate for their age.' },
      { q: 'Does my age change my rate on my birthday?', a: 'Your employer must pay the higher rate from the start of the next pay reference period after your birthday.' },
    ],
  },

  'day-rate-calculator': {
    howTitle: 'How to convert a day rate to a salary.',
    rulesTitle: 'Day rates explained.',
    faqTitle: 'Day rate FAQs.',
    answer: 'A day rate × the days you’ll work in a year gives the annual equivalent: £400 a day for 46 weeks of 5 days is £92,000. To turn a salary into a day rate, divide by about 260 working days.',
    guideTitle: 'Day rate examples.',
    guide: [
      { h: 'What is my day rate as an annual salary?', body: ['At 5 days a week for 46 weeks (230 days):', '- £250 a day = **£57,500**', '- £350 a day = **£80,500**', '- £400 a day = **£92,000**', '- £500 a day = **£115,000**', 'Use fewer weeks if you expect gaps between contracts.'] },
      { h: 'How do you convert a salary to a day rate?', body: ['A £50,000 salary ÷ 260 weekdays = **£192.31 a day** like for like. But an employee also gets paid holiday, bank holidays, sick pay and pension contributions, so a contractor would need roughly £50,000 ÷ 232 = £215.52 a day just to match the pay for the days actually worked – before any extra employer costs.'] },
      { h: 'How do you convert a day rate to an hourly rate?', body: ['Divide by the hours in the working day. £400 for a 7.5-hour day is **£53.33 an hour**; for an 8-hour day it’s £50.'] },
      { h: 'What does a contractor day rate need to cover?', body: ['- Holiday and bank holidays (an employee gets at least 28 days, often 33).', '- Sickness and time between contracts.', '- Pension, insurance, equipment, training and accountancy.', '- For limited companies, corporation tax before dividends.'] },
      { h: 'How does IR35 affect a day rate?', body: ['If a contractor works through their own company but the role is really like employment, the off-payroll working rules (IR35) apply and they’re taxed much like an employee. For medium and large clients, the client decides the status. ([GOV.UK – IR35](https://www.gov.uk/guidance/understanding-off-payroll-working-ir35))'] },
    ],
    faqs: [
      { q: 'What is £300 a day as a salary?', a: '£300 × 5 days × 46 weeks = £69,000 a year. Over 52 weeks with no time off it would be £78,000.' },
      { q: 'How many days a year do contractors work?', a: 'Usually 220–230 days, allowing for holiday, bank holidays and gaps between contracts.' },
      { q: 'Should I quote a day rate or an hourly rate?', a: 'Day rates are usual for professional contracts; hourly rates suit work with varying hours. Convert one to the other by the hours in your working day.' },
    ],
  },

  'redundancy-calculator': {
    howTitle: 'How to calculate statutory redundancy pay.',
    rulesTitle: 'Statutory redundancy pay rules in the UK.',
    faqTitle: 'Redundancy pay FAQs.',
    answer: 'Statutory redundancy pay is ½, 1 or 1½ weeks’ pay for each full year of service depending on age, with weekly pay capped at £751 and service capped at 20 years – a maximum of £22,530.',
    guideTitle: 'Redundancy pay worked through.',
    guide: [
      { h: 'How do you count the years?', body: ['Count back from the redundancy date, one full year of service at a time, using the age you were during each year. Only the most recent 20 years count. Years when you were 41 or older earn 1½ weeks, years from 22 to 40 earn 1 week, and years under 22 earn ½ a week.'] },
      { h: 'How much redundancy pay do you get after 10, 15 or 25 years?', body: ['- **Age 45, 15 years’ service, £800 a week:** 4 years at 41+ (6 weeks) + 11 years at 22–40 (11 weeks) = 17 weeks. Pay is capped at £751 a week, so **£12,767**.', '- **Age 60, 25 years’ service, £500 a week:** only 20 years count – 19 at 41+ (28.5 weeks) and 1 at 40 (1 week) = 29.5 weeks × £500 = **£14,750**.', '- **Age 30, 10 years’ service, £500 a week:** 2 years under 22 (1 week) + 8 years at 22+ (8 weeks) = 9 weeks = **£4,500**.'] },
      { h: 'What else is paid on redundancy?', body: ['On top of redundancy pay, you should get pay for your notice period (worked or paid in lieu), any holiday built up but not taken, and any other pay owed. Contracts often give enhanced redundancy pay above the statutory minimum. Check notice with the [notice period calculator](/notice-period-calculator).'] },
      { h: 'Do employers have to consult before redundancy?', body: ['Employers must consult individuals before making them redundant and use a fair selection process. Proposing 20 or more redundancies at one site within 90 days triggers collective consultation: at least 30 days before the first dismissal (45 days for 100 or more). ([GOV.UK – Redundancy](https://www.gov.uk/staff-redundancies))'] },
      { h: 'What if you’re offered another job instead of redundancy?', body: ['If you’re offered a suitable alternative job, you can try it for 4 weeks without losing your right to redundancy pay. Refuse a suitable offer without good reason and you may lose it.'] },
      { h: 'Can you take time off to look for work during redundancy?', body: ['Employees with 2 years’ service who are being made redundant can take reasonable paid time off to look for work or training – the employer only has to pay up to 40% of a week’s pay for it.'] },
      { h: 'What if your employer can’t pay redundancy pay?', body: ['If the employer is insolvent or refuses to pay, you can apply to the government’s Redundancy Payments Service. ([GOV.UK – Claim redundancy pay](https://www.gov.uk/claim-redundancy))'] },
    ],
    faqs: [
      { q: 'Do part-time years count for redundancy pay?', a: 'Yes. All continuous employment counts, whatever the hours. Weekly pay is your actual part-time pay.' },
      { q: 'Is weekly pay before or after tax?', a: 'Before tax – your gross weekly pay, averaged over the 12 weeks before notice if it varies.' },
      { q: 'Can I get redundancy pay and a new job straight away?', a: 'Yes. Starting a new job with a different employer doesn’t affect statutory redundancy pay.' },
    ],
  },

  'notice-period-calculator': {
    howTitle: 'How to calculate a notice period.',
    rulesTitle: 'Notice period rules in the UK.',
    faqTitle: 'Notice period FAQs.',
    answer: 'Statutory notice from an employer is 1 week after 1 month’s service, then 1 week for each full year from 2 years, up to 12 weeks. Employees must give at least 1 week, or what the contract says if longer.',
    guideTitle: 'Notice periods worked through.',
    guide: [
      { h: 'How much notice do you get for your length of service?', body: ['- Less than 1 month: no statutory notice', '- 1 month to 2 years: **1 week**', '- 2 years: **2 weeks**, 3 years: **3 weeks**, and so on', '- 12 years or more: **12 weeks**', 'If the contract gives longer notice, the longer period applies.'] },
      { h: 'How do you count the end date?', body: ['Notice starts the day after it’s given. Someone who started on 1 March 2019 and is given notice on 14 December 2026 has 7 full years’ service, so 7 weeks’ notice – employment ends on **1 February 2027**. Notice runs in calendar weeks, so weekends and bank holidays count.'] },
      { h: 'What is the notice period during probation?', body: ['Contracts often give shorter notice during probation, such as 1 week. It can’t be less than the statutory minimum once someone has worked for a month.'] },
      { h: 'What is pay in lieu of notice (PILON)?', body: ['If the contract allows it, the employer can end employment straight away and pay the notice period instead. PILON is taxed and has National Insurance deducted like normal pay.'] },
      { h: 'What is garden leave?', body: ['On garden leave you stay employed and paid during your notice, but are told not to work or contact clients. It’s only allowed if the contract says so or you agree.'] },
      { h: 'What happens to holiday during your notice period?', body: ['Holiday keeps building up during notice. An employer can require you to take holiday during your notice period (with notice twice as long as the leave), or pay you for what’s left. See the [holiday accrual calculator](/holiday-accrual-calculator).'] },
    ],
    faqs: [
      { q: 'Can I leave without working my notice?', a: 'Only if your employer agrees. Leaving early without agreement is a breach of contract, and they could claim losses, although this is rare.' },
      { q: 'Do I get paid if I’m off sick during my notice?', a: 'Usually yes. Notice pay during sickness depends on your contract and sick pay rules – check with Acas if unsure.' },
      { q: 'Is notice needed for gross misconduct?', a: 'No. An employer can dismiss for gross misconduct without notice after a fair process.' },
    ],
  },

  'pay-rise-calculator': {
    howTitle: 'How to calculate a pay rise.',
    rulesTitle: 'Pay rises explained.',
    faqTitle: 'Pay rise FAQs.',
    answer: 'New salary = current salary × (1 + rise ÷ 100). A 4% rise on £30,000 is £1,200, taking pay to £31,200 a year before tax.',
    guideTitle: 'Pay rise examples.',
    guide: [
      { h: 'What is a pay rise on £30,000 worth?', body: ['- 2% = **£600** a year (£50 a month), new salary £30,600', '- 3% = **£900** a year (£75 a month), new salary £30,900', '- 4% = **£1,200** a year (£100 a month), new salary £31,200', '- 5% = **£1,500** a year (£125 a month), new salary £31,500', '- 10% = **£3,000** a year (£250 a month), new salary £33,000'] },
      { h: 'How much of a pay rise do you take home?', body: ['A basic-rate taxpayer pays 20% income tax and 8% National Insurance on extra pay, so keeps about **72p of each extra £1**. A £1,200 rise is roughly £864 a year more take-home, less if pension contributions or student loan repayments also rise.'] },
      { h: 'Is your pay rise beating inflation?', body: ['Compare the percentage with inflation. A 3% rise when prices are up 4% is about a 1% cut in what your pay can buy. The Office for National Statistics publishes CPI inflation each month.'] },
      { h: 'How much is the minimum wage pay rise in April 2027?', body: ['Pay at or near the minimum must rise on 1 April when the rates change. From 1 April 2027 the National Living Wage is £13.21, up from £12.71 – a 3.9% rise. ([GOV.UK](' + NMW + '))'] },
      { h: 'Can an employer cut your pay?', body: ['Not without your agreement, if the pay is in your contract. A pay cut is a change to the contract, so the employer must consult and get agreement.'] },
    ],
    faqs: [
      { q: 'How do I calculate a percentage pay rise between two salaries?', a: '(New − old) ÷ old × 100. £28,000 to £29,400 is a 5% rise.' },
      { q: 'What is a typical pay rise in the UK?', a: 'It varies by year and sector. Compare your rise with inflation and with the change in the minimum wage to judge it.' },
      { q: 'Does a pay rise increase my pension?', a: 'Usually yes. Pension contributions are normally a percentage of pay, so both your and your employer’s contributions rise.' },
    ],
  },

  'average-weekly-earnings-calculator': {
    howTitle: 'How to calculate average weekly earnings.',
    rulesTitle: 'Average weekly earnings rules.',
    faqTitle: 'Average weekly earnings FAQs.',
    answer: 'Average weekly earnings are the gross pay in the relevant period (usually 8 weeks) divided by the weeks it covers. For monthly pay: total ÷ months × 12 ÷ 52.',
    guideTitle: 'Average weekly earnings examples.',
    guide: [
      { h: 'How do you calculate AWE for weekly pay?', body: ['Eight weekly payments of £450 in the relevant period: £3,600 ÷ 8 = **£450 a week**. That gives SSP of £123.25 a week (80% would be £360) and SMP of £405 for the first 6 weeks.'] },
      { h: 'How do you calculate AWE for monthly pay?', body: ['Two monthly payments of £2,000 in the relevant period: (£4,000 ÷ 2) × 12 ÷ 52 = **£461.54 a week**.'] },
      { h: 'How do you calculate AWE for four-weekly or irregular pay?', body: ['For four-weekly pay, divide the total by the number of weeks the payments cover (usually 8). If pay is irregular, use all the gross pay received in the relevant period and divide by the number of weeks in it.'] },
      { h: 'Which relevant period applies?', body: ['- **SSP:** the 8 weeks ending with the last payday before the period of sickness starts.', '- **SMP:** the 8 weeks (at least) ending with the last payday on or before the Saturday of the qualifying week – the 15th week before the expected week of childbirth.', '- **SPP and ShPP:** as for SMP, using the same qualifying week.', '- **SAP:** the same, but the qualifying week is the week you’re matched with a child.'] },
      { h: 'What happens if the earnings are just under the threshold?', body: ['For SMP, SPP, SAP and ShPP, average earnings must be at least £129 a week – even 1p under means no statutory pay (Maternity Allowance may apply instead). For SSP there’s no threshold from 6 April 2026: low earners get 80% of AWE.'] },
    ],
    faqs: [
      { q: 'Does overtime count in average weekly earnings?', a: 'Yes. Include all gross earnings paid in the relevant period: overtime, bonuses, commission, and statutory pay such as SSP.' },
      { q: 'What if an employee has worked less than 8 weeks?', a: 'For SSP, average the pay they have received. For SMP, they won’t usually have the 26 weeks’ service needed anyway.' },
      { q: 'Are salary sacrifice payments included?', a: 'No. Earnings are after salary sacrifice, which is why a large salary sacrifice can lower statutory pay.' },
    ],
  },
};
