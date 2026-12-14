// Page content: Holiday & leave. Markup: [text](url), **bold**, lines starting "- " become lists.
// Every rule here is from the GOV.UK pages listed in the registry `sources`.
const G = {
  ent: 'https://www.gov.uk/holiday-entitlement-rights/entitlement',
  calc: 'https://www.gov.uk/holiday-entitlement-rights/calculate-leave-entitlement',
  pay: 'https://www.gov.uk/holiday-entitlement-rights/holiday-pay',
  bh: 'https://www.gov.uk/bank-holidays',
};

export default {
  'holiday-entitlement-calculator': {
    lead: 'Almost all workers get 5.6 weeks’ paid holiday a year. Multiply 5.6 by the days (or hours) worked in a normal week, then apply the 28-day cap.',
    formula: { expr: '5.6 × days worked per week', note: 'Maximum 28 days. In hours: 5.6 × hours worked per week (capped at 28 days’ worth).' },
    example: { text: 'Sam works 4 days a week, 7.5 hours a day (30 hours). Days: 5.6 × 4 = 22.4 days. Hours: 5.6 × 30 = 168 hours.', value: '22.4', unit: 'days (168 hours)' },
    rulesTitle: 'Holiday entitlement rules.',
    sections: [
      { h: 'Who gets 5.6 weeks', body: ['Almost everyone classed as a worker is entitled to 5.6 weeks’ paid holiday a year – including agency workers, irregular-hours workers and part-year workers. Someone on a 5-day week gets 28 days. ([GOV.UK – Holiday entitlement](' + G.ent + '))'] },
      { h: 'The 28-day cap', body: ['Statutory paid holiday is limited to 28 days. Someone working 6 days a week (5.6 × 6 = 33.6) still only gets 28 days by law. An employer can choose to give more.'] },
      { h: 'Bank holidays', body: ['Bank holidays don’t have to be given as paid leave. Employers can count them as part of the 5.6 weeks, or give them on top. Check the contract.'] },
      { h: 'Compressed hours and different-length days', body: ['If someone works longer days on fewer days (for example 37.5 hours over 4 days), work in **hours**: 5.6 × 37.5 = 210 hours. That avoids short-changing them when a day off covers a long shift.'] },
      { h: 'Irregular hours and part-year workers', body: ['For leave years starting on or after 1 April 2024, holiday for irregular-hours and part-year workers builds up at 12.07% of hours worked each pay period. Use the [irregular hours holiday calculator](/irregular-hours-holiday-calculator).'] },
    ],
    faqs: [
      { q: 'How many days holiday is 5.6 weeks?', a: '5.6 weeks is 28 days for someone on a 5-day week. For other patterns, multiply 5.6 by the days worked each week: 4 days = 22.4 days, 3 days = 16.8 days, 2 days = 11.2 days.' },
      { q: 'How do I calculate holiday entitlement in hours?', a: 'Multiply 5.6 by the hours worked in a normal week. For 30 hours a week that’s 168 hours. Use hours when shift lengths vary from day to day.' },
      { q: 'Do part-time workers get the same holiday?', a: 'Yes, pro rata. Regular part-timers still get at least 5.6 weeks, which comes to fewer days – 16.8 days for 3 days a week. ([GOV.UK](' + G.ent + '))' },
      { q: 'Can my employer include bank holidays in my 28 days?', a: 'Yes. Bank holidays can count towards statutory leave. Many contracts say “20 days plus bank holidays”, which adds up to 28 days for a full-timer in England and Wales.' },
      { q: 'Does holiday build up while off sick or on maternity leave?', a: 'Yes. Statutory holiday keeps building up during sick leave and maternity, paternity or adoption leave. ([GOV.UK](' + G.calc + '))' },
    ],
  },

  'annual-leave-calculator': {
    lead: 'Add any carry-over to the year’s entitlement, then take away leave already taken and booked. We also show how much has built up so far under the accrual system.',
    formula: { expr: 'entitlement + carried over − taken − booked', note: 'Built up so far (accrual system): entitlement ÷ 12 × months started, rounded up to the nearest ½ day.' },
    example: { text: 'Aisha gets 28 days, carried over 2, has taken 5 and booked 3. 28 + 2 − 5 − 3 = 22 days left to book. By mid-March she has built up 28 ÷ 12 × 3 = 7 days, plus the 2 carried over.', value: '22', unit: 'days left' },
    rulesTitle: 'Annual leave rules.',
    sections: [
      { h: 'The leave year', body: ['Employers should tell staff their leave year when they start – for example 1 January to 31 December. If the contract doesn’t set one, it starts on the first day of the job. Statutory leave must be taken within the leave year. ([GOV.UK – Calculate leave entitlement](' + G.calc + '))'] },
      { h: 'Accrual system', body: ['In the first year of a job, an employer can use an accrual system: the worker gets one-twelfth of their leave each month. After 3 months of a 28-day year that’s 7 days.'] },
      { h: 'Carrying leave over', body: ['- A worker who gets 28 days can carry over up to 8 days, if the contract allows.', '- If they couldn’t take leave because they were off sick, they can carry over up to 20 of their 28 days (regular hours) or up to 28 days (irregular hours or part-year).', '- Leave missed because of family-related leave can be carried over.'] },
    ],
    faqs: [
      { q: 'How do I work out how much annual leave I have left?', a: 'Start with your yearly entitlement, add any days carried over, then subtract the days you’ve taken and the days you’ve already booked. Enter those above to see your balance.' },
      { q: 'How much annual leave do I build up each month?', a: 'Under the accrual system it’s one-twelfth of your yearly leave per month – 2.33 days a month on 28 days, rounded up to the nearest half day.' },
      { q: 'Can I lose annual leave I don’t take?', a: 'Usually unused statutory leave is lost at the end of the leave year unless the contract allows carry-over. But workers can carry it all over if they weren’t given a reasonable chance to take it or weren’t told they’d lose it. ([GOV.UK](' + G.calc + '))' },
      { q: 'Do bank holidays come out of my annual leave?', a: 'It depends on your contract. Bank holidays can be part of the 5.6 weeks or on top. If yours are included, count each bank holiday as a day taken.' },
    ],
  },

  'pro-rata-holiday-calculator': {
    lead: 'Statutory leave is 5.6 weeks a year, capped at 28 days. Scale it by the days or hours worked each week and the share of the leave year they work.',
    formula: { expr: '5.6 × days per week × months worked ÷ 12', note: 'In hours, use hours per week instead of days. Maximum 28 days. Part-days are rounded up, never down.' },
    example: { text: 'Priya works 3 days a week and starts on 1 April. Her full year is 5.6 × 3 = 16.8 days. She works 9 of 12 months, so 16.8 × 9 ÷ 12 = 12.6 days.', value: '13', unit: 'days, rounded up' },
    rulesTitle: 'Pro rata holiday rules.',
    sections: [
      { h: 'Starting part-way through the leave year', body: ['A worker who starts part-way through the leave year only gets part of the year’s leave – it depends on how much of the year is left. If they start part-way through a month, they can accrue that month’s twelfth from their first day. GOV.UK’s example: a 5-day worker starting on 13 January gets 28 ÷ 12 = 2.33, rounded up to **2.5 days** for January. ([GOV.UK](' + G.calc + '))'] },
      { h: 'Leaving part-way through the year', body: ['When someone leaves, work out the leave built up to their leaving date and take off what they’ve taken. Untaken statutory leave must be paid; leave taken over the amount built up can only be clawed back if the contract allows. For an exact day-by-day figure, use the [holiday accrual calculator](/holiday-accrual-calculator).'] },
      { h: 'Rounding', body: ['We round up to the nearest half day (or half hour), never down – rounding down would give less than the legal minimum.'] },
    ],
    faqs: [
      { q: 'Do part-time workers get bank holidays?', a: 'Bank holidays don’t have to be given as paid leave, but an employer can count them towards the 5.6 weeks. Part-time staff still get at least 5.6 weeks, which comes to fewer than 28 days – 16.8 days for 3 days a week.' },
      { q: 'Can I round part days up or down?', a: 'Up, never down – rounding down would give less than the legal minimum. We round up to the nearest half day (or half hour), as GOV.UK’s own worked example does: 2.33 days becomes 2.5.' },
      { q: 'What if someone leaves part-way through the year?', a: 'Choose Leaving, pick the month they leave and add the holiday they’ve already taken. We show what’s left to take or be paid for, or how much they’ve taken over.' },
      { q: 'What about irregular hours or zero-hours staff?', a: 'Choose Irregular hours above. For leave years starting from 1 April 2024, holiday for irregular-hours and part-year workers builds up at 12.07% of the hours they work in each pay period.' },
    ],
  },

  'part-time-holiday-calculator': {
    lead: 'Part-timers must not be treated less favourably than comparable full-timers. Give them the full-time allowance in proportion to the days they work – and never less than 5.6 weeks.',
    formula: { expr: 'full-time allowance × part-time days ÷ full-time days', note: 'Include bank holidays in the full-time allowance if full-timers get them. Never below 5.6 × days worked per week.' },
    example: { text: 'Full-timers work 5 days and get 25 days plus 8 bank holidays (33 days). Leo works 3 days: 33 × 3 ÷ 5 = 19.8 days, which is above the 16.8-day legal minimum.', value: '19.8', unit: 'days a year' },
    rulesTitle: 'Part-time holiday rules.',
    sections: [
      { h: 'Pro rata, not less', body: ['Part-time workers have the right to the same holiday as comparable full-timers, pro rata. If full-timers get more than the statutory minimum, part-timers should get the same extra in proportion. ([GOV.UK – Part-time workers’ rights](https://www.gov.uk/part-time-worker-rights))'] },
      { h: 'Bank holidays and part-timers', body: ['Bank holidays mostly fall on Mondays, so someone who works Mondays gets more of them than someone who doesn’t. The fair way is to add bank holidays into the full-time allowance and pro rata the total – then part-timers book bank holidays out of it like any other day. See the [bank holiday calculator](/bank-holiday-calculator).'] },
      { h: 'Working in hours', body: ['If part-time days are different lengths, convert to hours: multiply the days by the hours in a normal working day, or use 5.6 × weekly hours as the legal minimum.'] },
    ],
    faqs: [
      { q: 'How much holiday does a part-time worker get?', a: 'At least 5.6 weeks: 5.6 × the days they work each week. 2 days = 11.2 days, 3 days = 16.8, 4 days = 22.4. If full-timers get more than 28 days, part-timers get the extra pro rata.' },
      { q: 'Do part-time workers get bank holidays?', a: 'Not automatically – nobody has a legal right to bank holidays off on top. But if full-timers get them, part-timers should get a pro rata share so they aren’t treated less favourably.' },
      { q: 'What if a bank holiday falls on a part-timer’s day off?', a: 'If you pro rata bank holidays into their allowance, they don’t lose out – the share is already in their total and they book bank holidays they work as leave.' },
      { q: 'How do I pro rata holiday for someone who works 2.5 days?', a: 'Enter 2.5 days. The legal minimum is 5.6 × 2.5 = 14 days; on a 33-day full-time allowance the pro rata share is 33 × 2.5 ÷ 5 = 16.5 days.' },
    ],
  },

  'holiday-pay-calculator': {
    lead: 'Workers get a week’s pay for each week of statutory leave. How a “week’s pay” is worked out depends on how they’re paid.',
    formula: { expr: 'week’s pay ÷ days worked per week = a day’s holiday pay', note: 'Variable pay: a week’s pay is the average over the last 52 paid weeks (counting back up to 104 weeks).' },
    example: { text: 'Jo earns £26,000 a year and works 5 days. A week’s pay is £26,000 ÷ 52 = £500. A day’s holiday pay is £500 ÷ 5 = £100, so 3 days off = £300.', value: '£300', unit: 'for 3 days' },
    rulesTitle: 'Holiday pay rules.',
    sections: [
      { h: 'How a week’s pay is worked out', body: ['- **Regular hours, fixed pay:** their pay for a week.', '- **Shift work with regular hours:** the average weekly fixed hours over the previous 52 weeks, at their average hourly rate.', '- **Irregular-hours and part-year work:** their average pay over the previous 52 weeks, counting only weeks in which they were paid.', 'If a week had no pay, count back another week, up to 104 weeks. With less than 52 weeks’ pay, use the full weeks worked. ([GOV.UK – Holiday pay](' + G.pay + '))'] },
      { h: '“Normal” and “basic” pay', body: ['For regular-hours workers, at least 4 weeks must be paid at the “normal” rate – which includes commission, regular overtime and payments for length of service or qualifications, but usually not bonuses. The remaining 1.6 weeks can be paid at the “basic” rate. Irregular-hours and part-year workers get all leave at the normal rate.'] },
      { h: 'Monthly-paid staff', body: ['GOV.UK’s method: divide the month’s pay by the hours worked that month to get an average hourly rate, multiply by the hours worked in a week, and average that over the last 52 weeks.'] },
      { h: 'Records', body: ['From 6 April 2026, employers must keep records of annual leave and holiday pay for at least 6 years.'] },
    ],
    faqs: [
      { q: 'How is holiday pay calculated in the UK?', a: 'Holiday pay is a normal week’s pay for each week of leave. For fixed pay that’s simply their weekly pay; for variable pay it’s the average over the last 52 weeks in which they were paid.' },
      { q: 'Does holiday pay include overtime?', a: 'For the first 4 weeks of leave, “normal” pay includes regular overtime and commission. The extra 1.6 weeks can be paid at basic rate. Occasional, voluntary overtime is often left out – check how regular it is.' },
      { q: 'Is rolled-up holiday pay allowed?', a: 'Only for irregular-hours and part-year workers (for leave years starting from 1 April 2024), usually at 12.07% of pay. It’s not allowed for regular-hours workers. See the [irregular hours holiday calculator](/irregular-hours-holiday-calculator).' },
      { q: 'How do I work out a day’s holiday pay?', a: 'Divide a week’s pay by the number of days worked in a normal week. £500 a week over 5 days = £100 a day; over 4 days = £125 a day.' },
    ],
  },

  'irregular-hours-holiday-calculator': {
    lead: 'For irregular-hours and part-year workers, holiday builds up at 12.07% of the hours worked in each pay period. That’s 5.6 weeks of holiday over 46.4 weeks of work.',
    formula: { expr: 'hours worked in pay period × 12.07%', note: 'Rounded up to the nearest hour if the part-hour is 0.5 or more. Rolled-up holiday pay: 12.07% of pay for the period.' },
    example: { text: 'GOV.UK’s example: Chris is paid weekly and works 30 hours. 30 × 12.07 ÷ 100 = 3.621 hours, which rounds up to 4 hours. Chris can take it from the next pay period.', value: '4', unit: 'hours of holiday' },
    rulesTitle: 'Irregular hours holiday rules.',
    sections: [
      { h: 'Who counts as irregular-hours or part-year', body: ['- **Irregular hours:** the number of paid hours in a pay period often or always changes – like zero-hours and many casual contracts.', '- **Part-year:** there are periods of at least a week in the leave year when they don’t work and aren’t paid – like term-time staff.', 'This method applies to leave years starting on or after 1 April 2024. ([GOV.UK](' + G.calc + '))'] },
      { h: 'Rounding', body: ['GOV.UK says the entitlement must be rounded up to the nearest hour if it is 0.5 of an hour or more. We show both the rounded figure and the exact one. Where the part-hour is under 0.5 we keep the exact figure rather than rounding down.'] },
      { h: 'Rolled-up holiday pay', body: ['Employers can pay holiday pay with wages instead of when leave is taken (“rolled-up holiday pay”) for irregular-hours and part-year workers – normally 12.07% of pay for the period, shown separately on the payslip. Regular-hours workers can’t be paid this way. ([GOV.UK – Holiday pay](' + G.pay + '))'] },
    ],
    faqs: [
      { q: 'Why is it 12.07%?', a: '5.6 weeks of holiday ÷ 46.4 working weeks (52 − 5.6) = 12.07%. So someone who works every available week builds up exactly 5.6 weeks.' },
      { q: 'How do zero-hours workers get holiday?', a: 'They build up 12.07% of the hours they work each pay period and can take it from the next pay period. Holiday is paid at their normal rate.' },
      { q: 'Is 12.07% holiday pay the same as rolled-up holiday pay?', a: 'Rolled-up holiday pay is paying 12.07% of pay on top of wages each period, instead of paying when leave is taken. It’s only allowed for irregular-hours and part-year workers.' },
      { q: 'Does overtime count towards the hours?', a: 'Use the hours actually worked in the pay period. Holiday builds up on all hours worked, including overtime.' },
    ],
  },

  'holiday-accrual-calculator': {
    lead: 'When someone leaves, they’re owed pay for statutory holiday they’ve built up but not taken. Work out the share of the leave year they’ve worked, then take off the leave they’ve had.',
    formula: { expr: '(entitlement × share of leave year worked) − leave taken', note: 'Share = days from the leave year start to the leaving date ÷ days in the leave year. Multiply what’s owed by a day’s pay for the payout.' },
    example: { text: 'Ben gets 28 days, his leave year starts 1 January, he leaves on 30 June 2026 and has taken 10 days. 28 × 181 ÷ 365 = 13.88 days built up, so 3.88 days are owed. At £100 a day that’s £388.49.', value: '3.88', unit: 'days owed' },
    rulesTitle: 'Holiday on leaving.',
    sections: [
      { h: 'Untaken holiday is paid', body: ['On leaving, workers get paid for statutory holiday they’ve built up but not taken. Employers can also require leave to be taken during the notice period. ([GOV.UK – Holiday entitlement](https://www.gov.uk/holiday-entitlement-rights/taking-holiday-before-leaving-a-job))'] },
      { h: 'If they’ve taken too much', body: ['If someone has taken more holiday than they’ve built up, the employer can only deduct the extra from final pay if the contract or a written agreement allows it.'] },
      { h: 'Why we don’t round', body: ['GOV.UK’s half-day rounding is for working out leave for starters. For a leaver’s payout we show the exact figure (to two decimal places) so you can pay it precisely; rounding up in the worker’s favour is always allowed.'] },
    ],
    faqs: [
      { q: 'How do I calculate accrued holiday on leaving?', a: 'Multiply the yearly entitlement by the days worked in the leave year divided by the days in the year, then subtract leave already taken. Enter the dates above to do it automatically.' },
      { q: 'How is unused holiday pay calculated?', a: 'Multiply the days owed by a day’s holiday pay (a week’s pay ÷ days worked per week). Use the [holiday pay calculator](/holiday-pay-calculator) to work out the day rate.' },
      { q: 'Is accrued holiday pay taxed?', a: 'Yes. Payment for untaken holiday is taxed and has National Insurance deducted like normal pay.' },
      { q: 'Do bank holidays count?', a: 'If bank holidays are part of the entitlement in the contract, include them in the yearly figure and count any bank holidays already taken as leave taken.' },
    ],
  },

  'bank-holiday-calculator': {
    lead: 'There’s no legal right to bank holidays off, but if full-timers get them, part-timers should get a fair share. Bank holidays fall mostly on Mondays, so counting only the ones on someone’s working days is often unfair.',
    formula: { expr: 'bank holidays in the year × days worked per week ÷ 5', note: 'Compare with the bank holidays that actually fall on their working days. The difference is extra leave owed, or leave to book.' },
    example: { text: 'Mia works Monday to Wednesday in England in 2027. There are 8 bank holidays; 6 fall on her days. Her pro rata share is 8 × 3 ÷ 5 = 4.8, so she’d have 1.2 days of bank holiday to book as leave.', value: '4.8', unit: 'days pro rata' },
    rulesTitle: 'Bank holidays and part-time staff.',
    sections: [
      { h: 'No legal right to bank holidays off', body: ['Bank or public holidays don’t have to be given as paid leave. An employer can include them in the 5.6 weeks of statutory leave. ([GOV.UK – Holiday entitlement](' + G.ent + '))'] },
      { h: 'Treating part-timers fairly', body: ['If full-timers get bank holidays, part-timers must not be treated less favourably. The simplest fair method is to pro rata bank holidays into their total holiday, then they book off the bank holidays they would have worked.'] },
      { h: 'Different nations, different dates', body: ['England and Wales have 8 bank holidays in 2027, Scotland 9 and Northern Ireland 10. See [bank holidays 2027](/bank-holidays-2027).'] },
    ],
    faqs: [
      { q: 'Are part-time workers entitled to bank holidays?', a: 'No worker has a legal right to bank holidays off on top of 5.6 weeks. But part-timers should get a pro rata share of whatever full-timers get.' },
      { q: 'What happens if a bank holiday falls on a part-timer’s day off?', a: 'With the pro rata method, nothing is lost: they already have their share in their allowance. Without it, someone who doesn’t work Mondays can lose out.' },
      { q: 'How many bank holidays are there in 2027?', a: '8 in England and Wales, 9 in Scotland and 10 in Northern Ireland, including substitute days.' },
      { q: 'Do I get a day off in lieu if a bank holiday falls on a weekend?', a: 'When a bank holiday falls on a weekend a weekday “substitute day” becomes the bank holiday – for example Christmas Day 2027 is a Saturday, so Monday 27 December is the bank holiday.' },
    ],
  },

  'bank-holidays-2027': {
    lead: 'These are the official 2027 bank holidays from GOV.UK. If a bank holiday falls on a weekend, a substitute weekday is given instead.',
    formula: null,
    example: null,
    rulesTitle: 'Bank holidays 2027 explained.',
    sections: [
      { h: 'England and Wales', body: ['8 bank holidays: New Year’s Day, Good Friday, Easter Monday, Early May, Spring and Summer bank holidays, and Christmas Day and Boxing Day. In 2027 Christmas Day and Boxing Day fall on a weekend, so Monday 27 and Tuesday 28 December are substitute days.'] },
      { h: 'Scotland', body: ['9 bank holidays: Scotland also has 2 January and St Andrew’s Day, has no Easter Monday, and its Summer bank holiday is on the first Monday in August. 2 January 2027 is a Saturday, so the substitute day is Monday 4 January.'] },
      { h: 'Northern Ireland', body: ['10 bank holidays: Northern Ireland adds St Patrick’s Day (17 March) and the Battle of the Boyne (Orangemen’s Day, 12 July).'] },
      { h: 'Do staff get them off?', body: ['There’s no legal right to paid leave on bank holidays – it depends on the contract. Employers can count them towards the 5.6 weeks of statutory leave. For part-timers, see the [bank holiday calculator](/bank-holiday-calculator).'] },
    ],
    faqs: [
      { q: 'When is Easter 2027?', a: 'Good Friday is 26 March 2027 and Easter Monday is 29 March 2027 (Easter Monday is not a bank holiday in Scotland).' },
      { q: 'When are the May bank holidays in 2027?', a: 'The Early May bank holiday is Monday 3 May and the Spring bank holiday is Monday 31 May 2027, across the UK.' },
      { q: 'When is the August bank holiday 2027?', a: 'Monday 30 August 2027 in England, Wales and Northern Ireland, and Monday 2 August 2027 in Scotland.' },
      { q: 'Why are the Christmas 2027 bank holidays on 27 and 28 December?', a: 'Christmas Day 2027 is a Saturday and Boxing Day a Sunday, so the bank holidays move to the following Monday and Tuesday.' },
    ],
  },

  'toil-calculator': {
    lead: 'Time off in lieu (TOIL) is time off instead of overtime pay. There’s no law setting the rate – the contract or policy decides whether it’s hour-for-hour or more.',
    formula: { expr: 'extra hours worked × TOIL rate − TOIL taken', note: 'Divide by the hours in a normal working day to see the balance in days.' },
    example: { text: 'Nadia worked 6 extra hours. Her policy gives time and a half, so she earns 9 hours of TOIL. She’s taken 4, leaving 5 hours – two-thirds of a 7.5-hour day.', value: '5', unit: 'hours of TOIL left' },
    rulesTitle: 'TOIL rules.',
    sections: [
      { h: 'No legal right to TOIL', body: ['Employers don’t have to pay for overtime or give time off for it, but average pay for all hours worked must not fall below the National Minimum Wage. The contract or a TOIL policy sets the rules. ([GOV.UK – Overtime](https://www.gov.uk/overtime-your-rights))'] },
      { h: 'Agree it in writing', body: ['A good TOIL policy says: the rate (hour-for-hour or more), who approves overtime, how soon TOIL must be taken, the maximum balance and what happens to unused TOIL when someone leaves.'] },
      { h: 'Working time limits still apply', body: ['TOIL doesn’t change the 48-hour average weekly limit or rest break rules. Check with the [working time directive calculator](/working-time-calculator).'] },
    ],
    faqs: [
      { q: 'What does TOIL stand for?', a: 'Time off in lieu – time off given instead of paying for extra hours worked.' },
      { q: 'Is TOIL hour for hour?', a: 'Usually, but not always. Some employers give time and a half for weekend or late work. It’s whatever the contract or policy says.' },
      { q: 'Can my employer refuse TOIL?', a: 'If the contract or policy gives TOIL, they should follow it. If there’s no agreement, there’s no automatic right to time off in lieu.' },
      { q: 'Is TOIL paid if I leave?', a: 'Only if the contract or policy says so. Unlike statutory holiday, there’s no legal requirement to pay out unused TOIL.' },
    ],
  },
};
