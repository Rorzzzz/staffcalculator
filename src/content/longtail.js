// Long-tail round (15 Dec 2026): answers to real UK searches each page didn't yet answer
// (research/longtail-gaps.txt). Only on-topic, checked facts – off-topic phrases skipped.
// Figures from data/rates.js and src/lib/calc; rules from GOV.UK pages linked in each answer.
const G = (path) => 'https://www.gov.uk/' + path;

export default {
  'hours-calculator': { faqs: [
    { q: 'How many hours a week is full time?', a: 'There’s no legal number. GOV.UK says a full-time worker usually works 35 hours or more a week; 37.5 and 40 are the most common contracts. ([GOV.UK – Part-time worker rights](' + G('part-time-worker-rights') + '))' },
    { q: 'How many hours a week is part time?', a: 'Anything less than the employer’s full-time week. There’s no minimum, and part-timers must not be treated less favourably than comparable full-timers.' },
    { q: 'What is an annualised hours contract?', a: 'A contract for a set number of hours a year (for example 1,950) rather than a week, so hours can rise in busy months and fall in quiet ones. Pay is usually the same every month. The 48-hour average and rest break rules still apply week to week.' },
    { q: 'Can my employer reduce my hours?', a: 'Only if your contract allows it or you agree. Cutting hours without either is usually a breach of contract. A contract with a lay-off or short-time clause can allow it, and you may then get statutory guarantee pay for days with no work.' },
  ] },

  'irregular-hours-holiday-calculator': { faqs: [
    { q: 'Do zero-hours workers get maternity pay?', a: 'They can. Statutory Maternity Pay depends on 26 weeks’ continuous employment by the 15th week before the due date and average earnings of at least £129 a week – not on fixed hours. Those who don’t qualify may get Maternity Allowance instead.' },
    { q: 'How many days holiday do you get on a zero-hours contract?', a: 'There’s no fixed number of days. Holiday builds up at 12.07% of the hours actually worked, so someone who works 1,000 hours in a year builds up 120.7 hours of holiday.' },
  ] },

  'hourly-rate-calculator': { faqs: [
    { q: 'How do I calculate my hourly rate from my annual salary?', a: 'Divide the salary by 52, then by your weekly hours. £30,000 ÷ 52 = £576.92 a week; ÷ 37.5 hours = £15.38 an hour.' },
    { q: 'How much is on-call pay per hour?', a: 'There’s no legal on-call rate. Time on call counts as working time – and must meet the minimum wage – only when you’re required to be at or near the workplace. If you can be at home and get on with your own life, it usually doesn’t count unless you’re called out.' },
  ] },

  'working-days-calculator': { faqs: [
    { q: 'How many working days are in 2026?', a: '253 in England and Wales: 261 weekdays minus 8 bank holidays. 2025 and 2027 also have 253.' },
    { q: 'How many working days are in December 2026?', a: '21 in England and Wales. Christmas Day is a Friday and Boxing Day falls on a Saturday, so the substitute bank holiday is Monday 28 December.' },
    { q: 'How many working days are in August 2026?', a: '20 in England and Wales, after the summer bank holiday on Monday 31 August. Scotland’s summer bank holiday is on Monday 3 August instead.' },
    { q: 'What is the Excel formula for working days?', a: '=NETWORKDAYS(start, end, holidays) counts weekdays between two dates, including both, and skips any dates in the holidays range. Use NETWORKDAYS.INTL for other working weeks, for example =NETWORKDAYS.INTL(A1, B1, 11) for a Monday-to-Saturday week.' },
  ] },

  'working-time-calculator': { faqs: [
    { q: 'What are the working time rules for HGV and lorry drivers?', a: 'Drivers covered by the EU or GB drivers’ hours rules have their own limits: an average of 48 hours over 17 weeks, no more than 60 hours in any one week, and no opt-out. Driving itself is limited to 9 hours a day (10 hours twice a week), 56 hours a week and 90 hours in 2 weeks. ([GOV.UK – Drivers’ hours](' + G('drivers-hours/eu-rules') + '))' },
    { q: 'What breaks do HGV drivers get?', a: 'A break of at least 45 minutes after 4.5 hours’ driving. It can be split into 15 minutes then 30 minutes. Drivers also need a daily rest of 11 hours (which can be cut to 9 hours three times between weekly rests).' },
    { q: 'Does the 48-hour week include breaks?', a: 'No. Rest breaks when you’re free to do as you please don’t count as working time. Paid breaks you have to spend on call at work can count.' },
  ] },

  'minimum-wage-calculator': { faqs: [
    { q: 'Is the minimum wage different in Scotland or Wales?', a: 'No. The same rates apply across the whole UK. The Scottish and Welsh governments often pay the voluntary Real Living Wage to their own staff, but it isn’t a legal minimum for other employers.' },
    { q: 'How much is a full-time minimum wage salary?', a: 'At £12.71 an hour, £24,784.50 a year for 37.5 hours a week and £26,436.80 for 40 hours. From April 2027 (£13.21) that rises to £25,759.50 and £27,476.80.' },
    { q: 'Does commission count towards the minimum wage?', a: 'Yes – commission and bonuses count in the pay period they’re paid. Tips and service charges don’t count.' },
    { q: 'What is piece rate pay?', a: 'Pay per item produced or task done. It’s legal, but average pay for the hours worked must still reach the minimum wage – or the employer must use the “fair piece rate” rules for output work.' },
    { q: 'What is the accommodation offset?', a: 'The only amount an employer can count for providing accommodation towards minimum wage pay. It’s set each April – check the current daily and weekly limit on [GOV.UK](' + G('national-minimum-wage-accommodation') + ').' },
  ] },

  'rest-break-calculator': { faqs: [
    { q: 'How many hours between shifts do you need?', a: 'Adults are entitled to 11 hours’ rest in a row between working days, and under-18s to 12 hours. A 10pm finish means the next shift shouldn’t start before 9am, unless an exception like compensatory rest applies.' },
    { q: 'Do you get paid for lunch breaks?', a: 'Not by law. The 20-minute break for shifts over 6 hours can be unpaid; your contract says whether breaks are paid.' },
    { q: 'Can my employer force me to take a lunch break?', a: 'Employers must let you take the rest break, and can set when it’s taken. They can require you to take it rather than work through it.' },
  ] },

  'absence-rate-calculator': { faqs: [
    { q: 'How do you calculate the absence rate in Excel?', a: 'Put days lost in one cell and days available in another, then use =days_lost/days_available and format as a percentage. 120 days lost out of 5,000 available = 2.4%.' },
    { q: 'How do you calculate the absence rate for a month?', a: 'Use the same formula for just that month: days lost in the month ÷ working days available in the month (staff × working days) × 100.' },
  ] },

  'holiday-accrual-calculator': { faqs: [
    { q: 'Do you get paid for unused holiday when you leave?', a: 'Yes, for statutory holiday built up but not taken in the leave year you leave. Extra contractual holiday is paid only if the contract says so.' },
    { q: 'Can I use accrued holiday as my notice period?', a: 'You can ask to use it to finish earlier, and your employer can agree. Employers can also tell you to take holiday during notice, if they give the right amount of notice.' },
  ] },

  'adoption-pay-calculator': { faqs: [
    { q: 'How much do adoptive parents get paid?', a: 'Statutory Adoption Pay is 90% of average weekly earnings for 6 weeks, then £194.32 a week (or 90% if lower) for 33 weeks. The other adoptive parent can get paternity pay at the same weekly rate.' },
  ] },

  'bank-holiday-calculator': { faqs: [
    { q: 'How many bank holidays are there in the UK each year?', a: 'England and Wales usually have 8, Scotland 9 and Northern Ireland 10. Extra one-off holidays, like a coronation, add to that in some years.' },
    { q: 'How many bank holidays are there in 2026?', a: '8 in England and Wales, 9 in Scotland and 10 in Northern Ireland.' },
  ] },

  'parental-bereavement-leave-calculator': { faqs: [
    { q: 'How much is statutory parental bereavement pay?', a: '£194.32 a week or 90% of average weekly earnings, whichever is lower, for up to 2 weeks (2026/27 rate).' },
  ] },

  'maternity-pay-calculator': { faqs: [
    { q: 'How long does statutory maternity pay last?', a: '39 weeks: 6 weeks at 90% of average weekly earnings, then 33 weeks at £194.32 or 90%, whichever is lower. Maternity leave can last 52 weeks, so the last 13 weeks are unpaid unless your employer pays more.' },
    { q: 'How much is statutory maternity pay per month?', a: 'After the first 6 weeks, £194.32 a week works out at about £842 a month (× 52 ÷ 12). It’s usually paid on your normal payday, so the exact monthly amount depends on how many weeks fall in each pay period.' },
    { q: 'How much maternity pay do teachers get?', a: 'Teachers in local authority schools in England and Wales with a year’s continuous service by the 11th week before the due date get the Burgundy Book scheme: 4 weeks’ full pay, 2 weeks at 90%, 12 weeks at half pay plus SMP, then SMP for the remaining 21 weeks. The half-pay weeks depend on returning for at least 13 weeks. Academies can have their own schemes.' },
    { q: 'Can I get maternity pay if I’m unemployed?', a: 'Not SMP, which needs an employer. You may get Maternity Allowance if you worked (employed or self-employed) for at least 26 of the 66 weeks before the baby is due and earned at least £30 a week in 13 of them.' },
  ] },

  'holiday-pay-calculator': { faqs: [
    { q: 'How much holiday pay am I entitled to?', a: 'A week’s pay for each week of statutory holiday – at least 5.6 weeks a year. For the first 4 weeks that must include regular overtime, commission and allowances; the extra 1.6 weeks can be paid at basic pay unless your contract says otherwise.' },
    { q: 'How much holiday pay do apprentices get?', a: 'The same as other employees: at least 5.6 weeks a year, paid at their normal rate.' },
    { q: 'Can my employer not pay me for holidays?', a: 'Not for statutory holiday. Employees and workers must be paid for at least 5.6 weeks’ leave a year; only extra contractual leave can be unpaid. Rolled-up pay instead of paid time off is allowed only for irregular-hours and part-year workers.' },
  ] },

  'maternity-allowance-calculator': { faqs: [
    { q: 'How long does Maternity Allowance last?', a: 'Up to 39 weeks. If you only qualify because you did unpaid work in your spouse or civil partner’s business, it’s up to 14 weeks.' },
    { q: 'How do I apply for Maternity Allowance?', a: 'Use form MA1, online or on paper, from 26 weeks into the pregnancy. Send it with proof of earnings and your MATB1 certificate (or form SMP1 from your employer if they’ve refused SMP). ([GOV.UK – How to claim](' + G('maternity-allowance/how-to-claim') + '))' },
  ] },

  'overtime-calculator': { faqs: [
    { q: 'What is double time?', a: 'Twice the normal hourly rate. £12 an hour becomes £24 an hour for overtime paid at double time. There’s no legal right to it – it depends on your contract.' },
    { q: 'Can my employer make me work overtime?', a: 'Only if your contract says overtime is compulsory. Even then, you can’t be made to work more than an average of 48 hours a week unless you’ve opted out in writing.' },
  ] },

  'paternity-leave-calculator': { faqs: [
    { q: 'How long is paternity leave in the UK?', a: '1 or 2 weeks, taken as whole weeks within 52 weeks of the birth. It’s a day-one right; paternity pay needs 26 weeks’ service by the qualifying week. ([GOV.UK – Paternity pay and leave](' + G('paternity-pay-leave') + '))' },
    { q: 'How much maternity leave do fathers get?', a: 'Fathers and partners don’t get maternity leave. They get up to 2 weeks’ paternity leave, and the parents can share up to 50 weeks of leave as shared parental leave if the mother ends her maternity leave early.' },
    { q: 'Is paternity pay different in Scotland?', a: 'No. Statutory paternity pay is the same across the UK: £194.32 a week or 90% of average weekly earnings, whichever is lower.' },
  ] },

  'redundancy-calculator': { faqs: [
    { q: 'Is redundancy pay different in Northern Ireland?', a: 'The formula is the same, but Northern Ireland sets its own cap on a week’s pay: £783 from 6 April 2026 (£749 before), so the most you can get is £23,490 (30 × £783), against £22,530 in Great Britain. Choose Northern Ireland in the calculator. ([NI Increase of Limits Order 2026](https://www.legislation.gov.uk/nisr/2026/57/schedule/made))' },
    { q: 'What was the cap for redundancies before 6 April 2026?', a: 'In Great Britain, £719 a week (maximum £21,570) from 6 April 2025, and £700 (maximum £21,000) from 6 April 2024. The limit that applies is the one in force on the date you were made redundant, not the date you’re paid. Add the date in Advanced mode.' },
    { q: 'How much notice do you get for redundancy?', a: 'At least the statutory notice: 1 week if you’ve worked 1 month to 2 years, then 1 week per full year up to 12 weeks. Your contract may give more. Notice pay is paid on top of redundancy pay.' },
  ] },

  'ssp-calculator': { faqs: [
    { q: 'How much is SSP per day?', a: 'The weekly rate divided by the days you normally work: about £24.65 a day for 5 days a week, £30.81 for 4 days, £41.08 for 3 days and £61.63 for 2 days (at £123.25 a week).' },
    { q: 'Am I entitled to statutory sick pay?', a: 'From 6 April 2026, most employees are, from their first full day off sick, whatever they earn. You must be classed as an employee and have done some work for the employer. Self-employed people and most agency “workers” outside PAYE don’t qualify.' },
  ] },

  'shift-pattern-calculator': { faqs: [
    { q: 'How many hours legally between shifts?', a: '11 hours in a row for adults and 12 for under-18s, unless an exception applies – for example shift changeovers, where compensatory rest is given instead.' },
    { q: 'How much is a shift allowance?', a: 'There’s no legal shift allowance or night premium. Any extra pay for nights, weekends or rotating shifts comes from the contract or a collective agreement – commonly 10% to 33% on top of basic pay. Pay must still meet the minimum wage for every hour.' },
  ] },

  'holiday-entitlement-calculator': { faqs: [
    { q: 'How much holiday do apprentices get?', a: 'The same as any employee: at least 5.6 weeks a year (28 days for a 5-day week), which can include bank holidays.' },
    { q: 'Is holiday entitlement different in Scotland?', a: 'No. The 5.6-week minimum is the same in Scotland, England, Wales and Northern Ireland. Scotland has different bank holidays, which matters if your employer gives them on top.' },
    { q: 'How many days holiday do you get per month?', a: '28 days ÷ 12 = 2.33 days a month for a 5-day week. Part-timers build up a pro rata share.' },
  ] },

  'annual-leave-calculator': { faqs: [
    { q: 'Can my employer cancel my annual leave?', a: 'Yes, if they give as much notice as the leave, plus 1 day – 2 days’ notice to cancel 1 day off, 6 days to cancel 5 days. Your contract can set different rules.' },
    { q: 'Do I get paid my annual leave when I resign?', a: 'Yes. Statutory leave built up but not taken in the leave year you leave must be paid in your final pay.' },
  ] },

  'nhs-annual-leave-calculator': { faqs: [
    { q: 'How many hours of annual leave do NHS staff get?', a: 'Full time at 37.5 hours: 202.5 hours on starting (27 days), 217.5 hours after 5 years (29 days) and 247.5 hours after 10 years (33 days), all plus 8 bank holidays (60 hours).' },
    { q: 'How much annual leave after 10 years in the NHS?', a: '33 days plus bank holidays for full-time staff once you have 10 years’ reckonable NHS service.' },
  ] },

  'pro-rata-holiday-calculator': { faqs: [
    { q: 'How do I calculate pro rata holiday for a leaver?', a: 'Multiply the year’s entitlement by the fraction of the leave year worked, then take off holiday already used. 28 days × 6 ÷ 12 months = 14 days; if 10 were taken, 4 days are paid in the final pay.' },
  ] },

  'part-time-holiday-calculator': { faqs: [
    { q: 'How many days holiday do you get working 4 days a week?', a: '22.4 days (5.6 × 4), including bank holidays unless your contract gives them on top.' },
    { q: 'How many days holiday do you get working 3 days a week?', a: '16.8 days (5.6 × 3). 2 days a week gives 11.2 days.' },
  ] },

  'nhs-scotland-pay-scales': { faqs: [
    { q: 'What is a band 5 nurse salary in Scotland?', a: '£34,544 to £43,039 for 2026/27, for a 36-hour week. Newly qualified nurses usually start at the bottom of band 5.' },
    { q: 'What is a band 6 nurse salary in Scotland?', a: '£43,231 to £52,679 for 2026/27.' },
    { q: 'How much NHS annual leave do you get in Scotland?', a: 'Agenda for Change staff get 27 days on starting, 29 after 5 years and 33 after 10 years, plus public holidays – the same pattern as England.' },
  ] },

  'take-home-pay-calculator': { faqs: [
    { q: 'How much is £50,000 after tax?', a: 'About £39,520 a year (£3,293 a month) in England, Wales or Northern Ireland with a 1257L code, before pension or student loan: £7,486 income tax and £2,994.40 National Insurance.' },
    { q: 'What are the UK income tax brackets for 2026/27?', a: 'Outside Scotland: 0% on the first £12,570 (personal allowance), 20% to £50,270, 40% to £125,140 and 45% above. The allowance shrinks by £1 for every £2 over £100,000. Scotland has six bands from 19% to 48%.' },
    { q: 'How much income tax should I be paying?', a: 'Enter your salary above. As a check, on £30,000 with code 1257L it’s £3,486 a year. If your payslip shows much more, check your tax code.' },
  ] },

  'keeping-in-touch-days-calculator': { faqs: [
    { q: 'How many KIT days do you get?', a: 'Up to 10 during maternity or adoption leave, and up to 20 shared parental leave in touch (SPLIT) days for each parent on shared parental leave.' },
    { q: 'Can KIT days be half days?', a: 'Yes, but any work on a day – even an hour – uses up a whole KIT day.' },
  ] },

  'employer-ni-calculator': { faqs: [
    { q: 'How do you calculate employer NI?', a: '15% of pay above £5,000 a year (£416.67 a month). On a £30,000 salary: (£30,000 − £5,000) × 15% = £3,750 a year.' },
    { q: 'How much does it cost to employ someone in the UK?', a: 'Salary plus employer NI plus at least 3% pension on qualifying earnings. On £30,000 that’s about £34,463 a year: £3,750 NI and £712.80 pension, before any Employment Allowance.' },
  ] },

  'nhs-band-5-salary': { faqs: [
    { q: 'How much annual leave does band 5 get?', a: 'The same as every Agenda for Change band: 27 days on starting, 29 after 5 years and 33 after 10 years, plus 8 bank holidays.' },
  ] },

  'bank-holidays-2027': { faqs: [
    { q: 'How many bank holidays are there in 2027?', a: '8 in England and Wales, 9 in Scotland and 10 in Northern Ireland.' },
  ] },

  'bonus-tax-calculator': { faqs: [
    { q: 'How much is a £5,000 bonus after tax?', a: 'On a £40,000 salary outside Scotland, about £3,849: £1,000 income tax and £151.34 National Insurance in the bonus month. The NI is lower than 8% because part of the bonus month’s pay is over the upper limit, where the rate is 2%.' },
    { q: 'How do you calculate a pro rata bonus?', a: 'Multiply the full bonus by the share of the bonus year worked (or the hours worked). A £2,000 bonus for 9 months of a 12-month year = £1,500.' },
  ] },

  'bradford-factor-calculator': { faqs: [
    { q: 'What does the Bradford factor measure?', a: 'How disruptive someone’s absence pattern is. Squaring the number of spells means frequent short absences score far higher than one long absence with the same total days.' },
  ] },

  'nhs-pay-scales': { faqs: [
    { q: 'How much maternity pay do NHS staff get?', a: 'Agenda for Change staff with 12 months’ continuous NHS service by the 11th week before the due date get 8 weeks’ full pay, 18 weeks’ half pay plus statutory pay, then 13 weeks of statutory pay alone. Full and half pay include any SMP or Maternity Allowance. You must intend to return for at least 3 months.' },
    { q: 'When will the 2027/28 NHS pay rise be announced?', a: 'It hasn’t been announced yet. The 2026/27 award was 3.3% from 1 April 2026; next year’s figures will appear here once the government publishes them.' },
  ] },

  'pay-rise-calculator': { faqs: [
    { q: 'How do I calculate a backdated pay rise?', a: 'Work out the difference per pay period and multiply by the periods since the rise started. A rise from £2,500 to £2,575 a month backdated 4 months = £75 × 4 = £300 before tax. The [backdated pay calculator](/backdated-pay-calculator) does this, including part months.' },
  ] },

  'notice-period-calculator': { faqs: [
    { q: 'How do I work out 1 month’s notice?', a: 'A month’s notice ends on the same date in the next month: notice given on 21 September ends on 21 October. If there’s no matching date, it ends on the last day of the month (31 January → 28 February). Choose Months in the calculator and enter 1. It’s not the same as 4 weeks, which would end on 19 October.' },
    { q: 'Does my contract notice or the statutory notice apply?', a: 'Whichever is longer. Someone with 12 years’ service on a 1-month contract notice gets 12 weeks from their employer, because the statutory minimum is longer. A contract can give more notice than the law, never less.' },
    { q: 'What is the statutory notice period?', a: 'Employers must give at least 1 week after 1 month’s service, then 1 week per full year up to 12 weeks. Employees must give at least 1 week once they’ve worked a month, unless their contract says more.' },
    { q: 'Can my employer extend my notice period?', a: 'Not on their own. A notice period can only change if you agree to a new contract term. Your employer can ask you to work longer, but you can leave when your notice ends.' },
  ] },

  'jury-service-pay-calculator': { faqs: [
    { q: 'Do I get paid for jury duty?', a: 'Your employer doesn’t have to pay you, though many do. If they don’t, you claim loss of earnings from the court, up to £64.95 a day for the first 10 days (over 4 hours) in England and Wales.' },
    { q: 'Can my employer stop me doing jury service?', a: 'No. They must give you the time off. If it would cause serious problems for the business, you can ask the court to delay your service – your employer can’t refuse it.' },
  ] },

  'term-time-only-salary-calculator': { faqs: [
    { q: 'How many weeks is term time only?', a: 'Usually 39 weeks of school term. Some contracts add training days or a week either side, so check the working weeks stated in the contract.' },
    { q: 'What does term time only mean?', a: 'A contract to work only during school terms, common for teaching assistants and school support staff. Pay is usually spread evenly over 12 months and includes pay for statutory holiday.' },
  ] },

  'compressed-hours-calculator': { faqs: [
    { q: 'How do compressed hours work?', a: 'You work your full weekly hours in fewer days – for example 37.5 hours over 4 days of 9 hours 22 minutes – for the same pay. Holiday and bank holidays are best worked out in hours so you don’t lose out.' },
  ] },

  'toil-calculator': { faqs: [
    { q: 'How is time off in lieu calculated?', a: 'Usually hour for hour: 3 extra hours worked gives 3 hours off. Some employers give time and a half. The rate and any cap should be in your contract or TOIL policy.' },
  ] },

  'maternity-leave-calculator': { faqs: [
    { q: 'How long is maternity leave in the UK?', a: 'Up to 52 weeks: 26 weeks’ ordinary and 26 weeks’ additional maternity leave. The first 2 weeks after the birth are compulsory (4 for factory workers). Statutory maternity pay covers 39 of the 52 weeks.' },
    { q: 'Do I get paid during maternity leave?', a: 'If you qualify, statutory maternity pay for 39 weeks; your employer may pay more. If you don’t qualify, you may get Maternity Allowance.' },
  ] },

  'mileage-allowance-calculator': { faqs: [
    { q: 'What mileage allowance applies to electric cars?', a: 'The same approved mileage rates as petrol and diesel cars when employees use their own electric car for work.' },
    { q: 'Can self-employed people use the mileage rates?', a: 'Yes. Sole traders and partnerships can claim business mileage at the same rates through simplified expenses, instead of working out actual car costs.' },
  ] },

  'backdated-pay-calculator': { faqs: [
    { q: 'What does pay arrears mean?', a: 'Pay you’re owed for a past period – for example a backdated pay rise or hours that weren’t paid. Arrears are taxed in the pay period they’re paid.' },
  ] },

  'nhs-band-6-salary': { faqs: [
    { q: 'What is a band 6 mental health nurse salary?', a: 'The same as any band 6 role: £39,959 to £48,117 for 2026/27 in England (outside London). Pay depends on the band, not the nursing specialism.' },
  ] },

  'pro-rata-salary-calculator': { faqs: [
    { q: 'How do I calculate part-time pay?', a: 'Full-time salary × your hours ÷ full-time hours. £30,000 × 22.5 ÷ 37.5 = £18,000.' },
  ] },

  'teacher-pay-calculator': { faqs: [
    { q: 'How much maternity pay do teachers get?', a: 'In local authority schools in England and Wales, after a year’s service: 4 weeks’ full pay, 2 weeks at 90%, 12 weeks at half pay plus SMP, then SMP for 21 weeks (the Burgundy Book scheme). The half-pay weeks depend on returning for at least 13 weeks.' },
    { q: 'How many days holiday do teachers get?', a: 'Teachers work 195 days a year (190 with pupils) and are on paid leave for the rest of the school holidays. Holiday has to be taken during the school holidays.' },
  ] },

  'teacher-resignation-dates-calculator': { faqs: [
    { q: 'How much notice does a teacher have to give?', a: 'Under the Burgundy Book, at least 2 months’ notice to leave on 31 December or 30 April, and 3 months to leave on 31 August. Headteachers give 3 months, or 4 months to leave at the end of the summer term.' },
  ] },

  'unpaid-parental-leave-calculator': { faqs: [
    { q: 'How much unpaid parental leave can I take?', a: 'Up to 18 weeks for each child before their 18th birthday, normally no more than 4 weeks a year for each child.' },
  ] },

  'gender-pay-gap-calculator': { faqs: [
    { q: 'How do you calculate the gender pay gap percentage?', a: '(Men’s average hourly pay − women’s average hourly pay) ÷ men’s average hourly pay × 100. Men £20, women £18: (20 − 18) ÷ 20 = 10%.' },
  ] },

  'national-insurance-calculator': { faqs: [
    { q: 'How much National Insurance do I pay?', a: '8% of earnings between £12,570 and £50,270 a year, and 2% above that. On £30,000 that’s £1,394.40 a year.' },
    { q: 'How much National Insurance do self-employed people pay?', a: 'Class 4: 6% of profits between £12,570 and £50,270 and 2% above. Class 2 is no longer compulsory, but can be paid voluntarily to protect State Pension and benefit entitlement.' },
    { q: 'How can I check how much National Insurance I’ve paid?', a: 'Check your National Insurance record through your personal tax account or the HMRC app. Each payslip and your P60 also show what’s been deducted.' },
  ] },

  'pay-in-lieu-of-notice-calculator': { faqs: [
    { q: 'How is pay in lieu of notice calculated?', a: 'Basic pay for the notice period you don’t work. 4 weeks’ notice on £600 a week = £2,400. Monthly-paid staff with notice in months get that many months’ basic pay.' },
  ] },

  'pension-contributions-calculator': { faqs: [
    { q: 'How much is auto enrolment?', a: 'At least 8% of qualifying earnings (between £6,240 and £50,270), with at least 3% from the employer. On £30,000 that’s £1,900.80 a year: £1,188 from you (including tax relief) and £712.80 from your employer.' },
    { q: 'How much can I pay into a pension?', a: 'You get tax relief on contributions up to 100% of your earnings, with a £60,000 annual allowance for all contributions (lower for very high earners).' },
  ] },

  'salary-sacrifice-calculator': { faqs: [
    { q: 'How much salary can I sacrifice?', a: 'There’s no fixed limit, but pay after the sacrifice must stay at or above the minimum wage. Pension contributions above the £60,000 annual allowance lose their tax relief.' },
    { q: 'How does an electric car salary sacrifice work?', a: 'You give up salary in exchange for an employer-provided electric car. Because electric cars have a low benefit-in-kind rate, the tax and NI you save usually outweigh the small company car tax. See the [company car tax calculator](/company-car-tax-calculator).' },
  ] },

  'staff-turnover-calculator': { faqs: [
    { q: 'How do you calculate employee retention rate?', a: 'Staff at the start of the period who are still employed at the end ÷ staff at the start × 100. 50 at the start, 44 still there a year later = 88% retention.' },
  ] },

  'student-loan-repayment-calculator': { faqs: [
    { q: 'How much student loan do I repay on my salary?', a: '9% of income above your plan’s threshold. On £35,000 with Plan 2 (£29,385): 9% × £5,615 = £505 a year, about £42 a month.' },
  ] },

  'statutory-guarantee-pay-calculator': { faqs: [
    { q: 'Is guarantee pay the same in Northern Ireland?', a: 'Yes, from 6 April 2026 the limit is £41 a day for up to 5 days in any 3 months in both Great Britain and Northern Ireland. Before that it was £39 in both. ([NI Increase of Limits Order 2026](https://www.legislation.gov.uk/nisr/2026/57/schedule/made))' },
    { q: 'What is short-time working?', a: 'When an employer cuts your hours so you earn less than half a week’s pay. Like a lay-off, it’s only allowed if your contract says so, and you can get statutory guarantee pay for complete days without work.' },
  ] },

  'neonatal-care-leave-calculator': { faqs: [
    { q: 'How much is statutory neonatal care pay?', a: '£194.32 a week or 90% of average weekly earnings, whichever is lower (2026/27), for up to 12 weeks.' },
  ] },

  'tax-week-calculator': { faqs: [
    { q: 'What is a payroll calendar?', a: 'A list of each pay date with its tax week or tax month number. Payroll uses the number to work out cumulative tax-free pay and tax due to date.' },
  ] },

  'direct-earnings-attachment-calculator': { faqs: [
    { q: 'What is the difference between a DEA and an attachment of earnings order?', a: 'A DEA is made by the DWP to recover benefit overpayments, without a court. An attachment of earnings order is made by a court for debts like county court judgments or fines.' },
  ] },

  'unfair-dismissal-compensation-calculator': { faqs: [
    { q: 'Is unfair dismissal compensation different in Northern Ireland?', a: 'Yes. Northern Ireland has its own law: the compensatory award is capped at £123,785 from 6 April 2026, with no “52 weeks’ pay” limit, and a week’s pay for the basic award is capped at £783. The January 2027 changes in Great Britain (no cap, and a shorter qualifying period) don’t apply in Northern Ireland, where the qualifying period is 1 year. ([NI Increase of Limits Order 2026](https://www.legislation.gov.uk/nisr/2026/57/schedule/made))' },
    { q: 'How do you calculate the basic award?', a: 'The same formula as statutory redundancy pay: half a week’s pay for each full year under 22, 1 week for each year aged 22 to 40, and 1.5 weeks for each year aged 41 or over – up to 20 years, at up to £751 a week.' },
    { q: 'How much does an employment tribunal cost?', a: 'There’s no fee to bring a claim. Each side usually pays its own legal costs, whatever the result; costs orders against the other side are rare.' },
  ] },

  'carers-leave-calculator': { faqs: [
    { q: 'How many days carer’s leave are you entitled to?', a: 'One week in any 12 months – 5 days for someone who works 5 days a week. It can be taken in half days, single days or a whole week.' },
  ] },

  'company-car-tax-calculator': { faqs: [
    { q: 'When is the P11D deadline?', a: 'P11D and P11D(b) forms are due by 6 July after the tax year ends, and Class 1A NI must reach HMRC by 22 July (19 July by cheque). ([GOV.UK – Reporting benefits](' + G('employer-reporting-expenses-benefits') + '))' },
    { q: 'What changes for company cars from April 2027?', a: 'From 6 April 2027, employers must report company cars and fuel (along with vans and medical insurance) through payroll, deducting the tax and Class 1A NI in real time – no P11D for those benefits. ([GOV.UK – Mandatory payrolling](' + G('guidance/prepare-for-mandatory-payrolling-of-benefits-in-kind') + '))' },
  ] },

  'fte-calculator': { faqs: [
    { q: 'How do you calculate FTE for part-time staff?', a: 'Their contracted hours ÷ the full-time week. 22.5 hours ÷ 37.5 = 0.6 FTE.' },
  ] },
  'right-to-work-check-calculator': { faqs: [
    { q: 'How long does a right to work check take?', a: 'An online check with a share code gives the result as soon as you enter the code and the person’s date of birth on GOV.UK. A manual check of original documents is done in person. If you need the Employer Checking Service, it aims to reply within 5 working days of a valid request.' },
    { q: 'How long is a right to work share code valid?', a: '90 calendar days from when it was issued. It can be used as many times as needed in that time. Share codes starting with R or S are for other services and can’t be used.' },
    { q: 'How do I check a right to work share code?', a: 'Use the GOV.UK service “Check a job applicant’s right to work: use their share code”. Enter the share code and their date of birth, check the photo matches the person, and record your business name in full.' },
    { q: 'How do I get a Positive Verification Notice?', a: 'Request a check through the Employer Checking Service online on GOV.UK. You need it when someone can’t prove their right to work online or with documents because an in-time application, appeal or administrative review is pending, or in a few other cases set out in the employer’s guide.' },
    { q: 'What is 3C leave?', a: 'When someone applies to extend their permission before it runs out, section 3C of the Immigration Act 1971 extends their existing permission, with the same conditions, while the application and any appeal or review are pending. Use the Employer Checking Service to confirm it.' },
    { q: 'What is the employer right to work helpline number?', a: 'The Employer Enquiry helpline is 0300 790 6268.' },
  ] },
  'skilled-worker-salary-calculator': { faqs: [
    { q: 'What is the minimum salary for a Skilled Worker visa in the UK?', a: '£41,700 a year, or the going rate for the job if that’s higher. It’s £33,400 for new entrants, STEM PhD holders and Immigration Salary List jobs, £37,500 for other relevant PhDs, and £25,000 for listed health and education jobs.' },
    { q: 'Is there a minimum hourly rate for a Skilled Worker?', a: 'Not a separate one. The pay in each pay period must cover the going rate for every hour worked (the going rate tables show the hourly figure), and the National Minimum Wage applies as for any worker.' },
    { q: 'Can a Skilled Worker work part time?', a: 'Yes, as long as the salary still meets both rules. The going rate is reduced in line with the hours, but the general threshold, such as £41,700, isn’t, so part-time pay needs a higher hourly rate.' },
    { q: 'Can a Skilled Worker work extra hours?', a: 'Yes. Extra hours for the sponsor are allowed, but overtime pay doesn’t count towards the salary requirement. A second job (supplementary employment) is allowed while they keep working in the sponsored job, within the limits in the Immigration Rules.' },
    { q: 'What is the lower going rate for Skilled Workers?', a: 'Workers first sponsored before 4 April 2024 who have stayed on the route, and Health and Care ASHE salary jobs, are checked against the going rates in Tables 2, 2aa and 2a of Appendix Skilled Occupations, with general thresholds from £31,300 down to £25,000.' },
  ] },
};
