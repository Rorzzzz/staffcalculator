// Extra page content (owner request 14 Dec 2026, after the competitor analysis): search-style
// headings, a one-line answer, situation guides and more FAQs. Merged over src/content/holiday.js.
// Every figure is from GOV.UK or worked out with src/lib/calc (see research/competitor-analysis.md).
const G = {
  ent: 'https://www.gov.uk/holiday-entitlement-rights/entitlement',
  calc: 'https://www.gov.uk/holiday-entitlement-rights/calculate-leave-entitlement',
  pay: 'https://www.gov.uk/holiday-entitlement-rights/holiday-pay',
  book: 'https://www.gov.uk/holiday-entitlement-rights/booking-time-off',
  leave: 'https://www.gov.uk/holiday-entitlement-rights/taking-holiday-before-leaving-a-job',
  bh: 'https://www.gov.uk/bank-holidays',
  pt: 'https://www.gov.uk/part-time-worker-rights',
};

export default {
  'holiday-entitlement-calculator': {
    howTitle: 'How to calculate holiday entitlement.',
    rulesTitle: 'Holiday entitlement rules in the UK.',
    faqTitle: 'Holiday entitlement FAQs.',
    answer: 'Full-time workers on a 5-day week get at least 28 days’ paid holiday a year (5.6 weeks), which can include bank holidays. Everyone else gets 5.6 times their normal working week, up to 28 days.',
    guideTitle: 'Holiday entitlement by working pattern.',
    guide: [
      { h: 'How much holiday do you get for 1 to 6 days a week?', body: ['Multiply 5.6 by the days worked each week:', '- 1 day a week: **5.6 days**', '- 2 days a week: **11.2 days**', '- 3 days a week: **16.8 days**', '- 4 days a week: **22.4 days**', '- 5 days a week: **28 days**', '- 6 days a week: **28 days** (5.6 × 6 = 33.6, but statutory leave is capped at 28 days)', 'These are legal minimums. A contract can give more, and part-timers must get a pro rata share of any extra that full-timers get.'] },
      { h: 'How many hours of holiday do you get a year?', body: ['Multiply 5.6 by the hours worked in a normal week. 20 hours a week gives 112 hours, 30 hours gives 168 hours and 37.5 hours gives 210 hours.', 'Hours are fairer when days are different lengths. Someone who works 8 hours on Monday and Tuesday and 4 hours on Wednesday works 20 hours a week, so they get 112 hours. Booking a Monday off uses 8 hours; booking a Wednesday uses 4.'] },
      { h: 'How much holiday do you get in your first year?', body: ['If someone starts part-way through the leave year, they get a share of the year’s leave based on how much of the year is left – use the [pro rata holiday calculator](/pro-rata-holiday-calculator). In the first year of a job, an employer can also use an **accrual system**: the worker builds up one-twelfth of their leave each month and can only take what they’ve built up so far. ([GOV.UK](' + G.calc + '))'] },
      { h: 'When does holiday entitlement reset?', body: ['At the start of each leave year. The contract should say when it starts – often 1 January or 1 April. If it doesn’t, the leave year starts on the first day of the job and then on each anniversary. Statutory leave should normally be taken within the leave year it belongs to. ([GOV.UK](' + G.calc + '))'] },
      { h: 'Can an employer give more than 5.6 weeks?', body: ['Yes. Many employers give 25 days plus bank holidays (33 days for a 5-day week). The rules for the extra days – such as how much can be carried over, or whether it’s paid on leaving – are set by the contract, not by law.'] },
      { h: 'Who doesn’t get statutory holiday?', body: ['Genuinely self-employed people don’t get paid holiday. Almost everyone else does – employees and “workers”, including agency workers, zero-hours staff and people on short or fixed-term contracts. ([GOV.UK – Holiday entitlement](' + G.ent + '))'] },
    ],
    faqs: [
      { q: 'Can I be paid instead of taking my holiday?', a: 'Not for statutory leave while you’re still employed. Statutory holiday can only be swapped for pay when the job ends. Extra contractual holiday can be paid out if the contract allows. ([GOV.UK](' + G.ent + '))' },
      { q: 'Can my employer tell me when to take holiday?', a: 'Yes. An employer can require workers to take leave at certain times, such as a Christmas shutdown, as long as they give notice at least twice as long as the leave – 2 days’ notice for 1 day off. ([GOV.UK – Booking time off](' + G.book + '))' },
      { q: 'How much holiday do I get on a 4-day week?', a: '5.6 × 4 = 22.4 days a year. If your 4 days are long days (compressed full-time hours), work in hours instead: 5.6 × your weekly hours.' },
    ],
  },

  'annual-leave-calculator': {
    howTitle: 'How to calculate annual leave left.',
    rulesTitle: 'Annual leave rules in the UK.',
    faqTitle: 'Annual leave FAQs.',
    answer: 'Annual leave left = your yearly allowance + any days carried over − days taken − days booked. The legal minimum allowance is 5.6 weeks a year: 28 days on a 5-day week.',
    guideTitle: 'Booking, losing and carrying over annual leave.',
    guide: [
      { h: 'How much notice do you need to give to book annual leave?', body: ['Unless the contract says otherwise, a worker must give notice at least **twice as long** as the leave, plus 1 day – 3 days’ notice for 1 day off, or 11 days for 5 days off. An employer can refuse or cancel leave, but must give as much notice as the leave requested, plus 1 day – 6 days’ notice to refuse 5 days off. ([GOV.UK – Booking time off](' + G.book + '))'] },
      { h: 'Can your employer make you take annual leave?', body: ['Yes, with notice at least twice as long as the leave they want you to take. That’s how Christmas shutdowns usually work: if the business closes for 3 days, staff use 3 days of their allowance and must be told at least 6 days before.'] },
      { h: 'What happens to annual leave when you’re off sick?', body: ['Leave keeps building up while someone is off sick. If they fall ill during a holiday, they can take that time as sick leave instead and rebook the holiday (the employer may ask for evidence). If sickness stops them taking leave, they can carry over up to 20 days into the next leave year (up to 28 days for irregular-hours and part-year workers), to be used within 18 months. ([GOV.UK](' + G.calc + '))'] },
      { h: 'Do you build up annual leave on maternity leave?', body: ['Holiday builds up as normal during maternity, paternity, adoption and shared parental leave. Leave that can’t be taken because of family leave can be carried over into the next leave year. Many people add their holiday to the start or end of their family leave.'] },
      { h: 'What happens to annual leave when you leave a job?', body: ['Any statutory leave built up but not taken must be paid in the final pay packet. The employer can also tell you to use leave during your notice period. Work out the exact figure with the [holiday accrual calculator](/holiday-accrual-calculator). ([GOV.UK](' + G.leave + '))'] },
      { h: 'Do half days and bank holidays count?', body: ['Yes – book half days as 0.5. If your contract includes bank holidays in your allowance, each bank holiday you’re off counts as a day taken. If it says “plus bank holidays”, they don’t come out of your annual leave.'] },
    ],
    faqs: [
      { q: 'Can my employer refuse my annual leave request?', a: 'Yes, if they give as much notice as the leave you asked for, plus 1 day – 11 days’ notice to refuse 10 days off. They can’t stop you taking your statutory leave altogether – you must be able to use 5.6 weeks during the leave year.' },
      { q: 'Is annual leave the same as holiday entitlement?', a: 'Yes. “Annual leave”, “holiday” and “holiday entitlement” all mean paid time off. The legal minimum is 5.6 weeks a year.' },
      { q: 'Do zero-hours workers get annual leave?', a: 'Yes. Irregular-hours workers build up holiday at 12.07% of the hours they work each pay period. See the [irregular hours holiday calculator](/irregular-hours-holiday-calculator).' },
    ],
  },

  'pro-rata-holiday-calculator': {
    howTitle: 'How to calculate pro rata holiday.',
    rulesTitle: 'Pro rata holiday rules in the UK.',
    faqTitle: 'Pro rata holiday FAQs.',
    answer: 'Pro rata holiday is 5.6 weeks a year scaled to the days someone works and the part of the leave year they’re employed: 5.6 × days a week × months worked ÷ 12, rounded up to the nearest half day.',
    guideTitle: 'Pro rata holiday in common situations.',
    guide: [
      { h: 'How do you calculate holiday pro rata, step by step?', body: ['- **Step 1 – full year:** 5.6 × the days worked each week (maximum 28 days). 3 days a week = 16.8 days.', '- **Step 2 – part of the year:** multiply by the months they’ll work in the leave year and divide by 12. Starting on 1 April in a January–December year = 9 months: 16.8 × 9 ÷ 12 = 12.6 days.', '- **Step 3 – round:** round part-days up to the nearest half day. 12.6 becomes **13 days**. Never round down.'] },
      { h: 'How much holiday does a part-timer get if they start mid-year?', body: ['Someone working 2 days a week who starts on 1 October in a January–December leave year has 3 months left. Their full year would be 5.6 × 2 = 11.2 days, so they get 11.2 × 3 ÷ 12 = 2.8 days, rounded up to **3 days**.'] },
      { h: 'How do you calculate pro rata holiday in hours?', body: ['Use hours when days are different lengths. 22.5 hours a week over 3 days, starting on 1 April in a January–December year: 5.6 × 22.5 = 126 hours a year, × 9 ÷ 12 = **94.5 hours**. Choose “Hours” in the calculator above.'] },
      { h: 'How much holiday for full-time hours over 4 days?', body: ['Someone working 37.5 hours over 4 days isn’t part-time. In days they’d get 5.6 × 4 = 22.4 days, but each day off covers a 9.4-hour shift. In hours they get 5.6 × 37.5 = **210 hours** – the same 5.6 weeks as a 5-day worker. Hours avoid short-changing compressed-hours staff.'] },
      { h: 'How do you pro rata holiday for term-time or variable hours?', body: ['Term-time staff who aren’t paid for some weeks of the year, and staff whose hours change from week to week, are usually “part-year” or “irregular-hours” workers. For leave years starting from 1 April 2024 their holiday builds up at **12.07% of hours worked** each pay period instead. Use the [irregular hours holiday calculator](/irregular-hours-holiday-calculator). ([GOV.UK](' + G.calc + '))'] },
      { h: 'What if someone changes hours part-way through the year?', body: ['Work out each period separately so leave already built up isn’t lost. Someone who works 5 days for 6 months, then 3 days for 6 months, gets 28 × 6 ÷ 12 + 16.8 × 6 ÷ 12 = 14 + 8.4 = **22.4 days** for the year.'] },
      { h: 'What if the leave year doesn’t start in January?', body: ['Many employers run leave years from April to March. Use “Change leave year” in the calculator: with an April start, someone joining on 1 July has 9 months left, so a 5-day worker gets 28 × 9 ÷ 12 = **21 days**.'] },
    ],
    faqs: [
      { q: 'What does pro rata mean for holiday?', a: '“In proportion.” A pro rata holiday entitlement is the full-time allowance scaled to the days or hours someone works and the share of the year they’re employed.' },
      { q: 'Does pro rata holiday include bank holidays?', a: 'Only if the contract says bank holidays are part of the allowance. If full-timers get 20 days plus 8 bank holidays, a 3-day worker’s pro rata share is 28 × 3 ÷ 5 = 16.8 days in total.' },
      { q: 'Is pro rata holiday the same as accrued holiday?', a: 'Not quite. Pro rata is the share of a year’s leave someone is entitled to. Accrued holiday is what they’ve built up so far, usually worked out on leaving – see the [holiday accrual calculator](/holiday-accrual-calculator).' },
    ],
  },

  'part-time-holiday-calculator': {
    howTitle: 'How to calculate part time holiday.',
    rulesTitle: 'Part time holiday rules in the UK.',
    faqTitle: 'Part time holiday FAQs.',
    answer: 'Part-time workers get at least 5.6 times the days they work each week – 16.8 days for 3 days a week – plus a pro rata share of any extra holiday full-timers get.',
    guideTitle: 'Part-time holiday by situation.',
    guide: [
      { h: 'How many days holiday does a part-time worker get?', body: ['The legal minimum is 5.6 × days worked a week:', '- 1 day: **5.6 days**', '- 2 days: **11.2 days**', '- 2.5 days: **14 days**', '- 3 days: **16.8 days**', '- 4 days: **22.4 days**', 'If full-timers get more than 28 days, use the full-time allowance instead: full-time days × part-time days ÷ full-time days.'] },
      { h: 'How do you work out part-time holiday when days are different lengths?', body: ['Convert to hours. Someone who works 8 hours on Monday and Wednesday and 4 hours on Friday works 20 hours a week, so the minimum is 5.6 × 20 = **112 hours**. A Monday off uses 8 hours of their allowance; a Friday uses 4.'] },
      { h: 'What if full-timers get more than 28 days?', body: ['Part-timers must not be treated less favourably than comparable full-timers. If full-timers get 25 days plus 8 bank holidays (33 days), a 3-day worker should get 33 × 3 ÷ 5 = **19.8 days**, not just the 16.8-day legal minimum. ([GOV.UK – Part-time workers’ rights](' + G.pt + '))'] },
      { h: 'Do part-timers lose out on bank holidays?', body: ['Most bank holidays fall on a Monday. In England in 2027, 5 of the 8 bank holidays are on a Monday and only 2 on a Friday. If bank holidays are simply “given off”, a Monday worker gets 5 days off and a Friday worker gets 2 for the same 1 day a week. The fair fix is to add bank holidays into the total allowance pro rata, then everyone books bank holidays they would have worked. Compare both with the [bank holiday calculator](/bank-holiday-calculator).'] },
      { h: 'What happens to holiday when moving from full-time to part-time?', body: ['Work out each period separately. Leave built up while full-time shouldn’t be cut because hours later fall. Someone who was full-time for 4 months and then 3 days a week for 8 months gets 28 × 4 ÷ 12 + 16.8 × 8 ÷ 12 = 9.33 + 11.2 = **20.53 days**, rounded up to 21.'] },
      { h: 'How much holiday do job-sharers get?', body: ['Each job-sharer gets holiday in proportion to their own days or hours. Two people splitting a 5-day role 2.5 days each get at least 14 days each, plus a pro rata share of any extra the full-time role gets.'] },
    ],
    faqs: [
      { q: 'How many hours holiday does a part-time worker get?', a: '5.6 × the hours they work each week. 16 hours a week = 89.6 hours, 24 hours = 134.4 hours.' },
      { q: 'Is it legal to give part-timers less holiday?', a: 'Not less in proportion. Part-time workers have the right to the same holiday as comparable full-timers, pro rata – and never less than 5.6 weeks of their working pattern.' },
      { q: 'Do part-timers get a share of company extra days, like a birthday day off?', a: 'Usually yes, pro rata, if full-timers get them – treating part-timers less favourably without a good reason isn’t allowed.' },
    ],
  },

  'holiday-pay-calculator': {
    howTitle: 'How to calculate holiday pay.',
    rulesTitle: 'Holiday pay rules in the UK.',
    faqTitle: 'Holiday pay FAQs.',
    answer: 'Holiday pay is a normal week’s pay for each week of leave. For fixed pay it’s the usual weekly pay; for variable pay it’s the average over the last 52 weeks in which the worker was paid.',
    guideTitle: 'Holiday pay for different types of worker.',
    guide: [
      { h: 'How do you calculate holiday pay for salaried staff?', body: ['Divide the annual salary by 52 for a week’s pay, then by the days worked a week for a day’s pay. £30,000 a year on a 5-day week is £576.92 a week and £115.38 a day. Most salaried staff simply keep getting their normal salary while on leave.'] },
      { h: 'How do you calculate holiday pay for hourly-paid staff?', body: ['A week’s pay is their contracted hours × their hourly rate. 30 hours a week at £13 an hour is £390 a week; on a 5-day pattern of 6-hour days, a day’s holiday pay is £78.'] },
      { h: 'How do you calculate holiday pay with overtime or commission?', body: ['Average the worker’s pay over the previous **52 weeks in which they were paid**. Skip weeks with no pay and count back further, up to 104 weeks. Someone paid £20,800 over their last 52 paid weeks gets £400 for each week of holiday. With less than 52 weeks’ history, use the full weeks they have. ([GOV.UK – Holiday pay](' + G.pay + '))'] },
      { h: 'How is holiday pay worked out for zero-hours workers?', body: ['They build up holiday at 12.07% of hours worked. When they take it, pay them their average week’s pay over the last 52 paid weeks – or use rolled-up holiday pay of 12.07% added to each payslip. See the [irregular hours holiday calculator](/irregular-hours-holiday-calculator).'] },
      { h: 'How much holiday pay is owed when someone leaves?', body: ['Pay for any statutory leave built up but not taken. Multiply the days owed by a day’s holiday pay. The [holiday accrual calculator](/holiday-accrual-calculator) works out both.'] },
      { h: 'What are the most common holiday pay mistakes?', body: ['- Paying basic pay only when regular overtime or commission should be included in the first 4 weeks.', '- Averaging over 12 weeks instead of 52 (the rule changed in April 2020).', '- Using rolled-up holiday pay for regular-hours staff, which isn’t allowed.', '- Not keeping holiday records – required for 6 years from 6 April 2026.'] },
    ],
    faqs: [
      { q: 'Can holiday pay be less than normal pay?', a: 'For the first 4 weeks of leave, no – it must be “normal” pay, including regular overtime and commission. The remaining 1.6 weeks can be paid at basic rate.' },
      { q: 'Does holiday pay include bonuses?', a: 'Usually not one-off or discretionary bonuses. Payments that are linked to the work done, such as regular commission, normally count towards normal pay.' },
      { q: 'Is holiday pay taxed?', a: 'Yes. Holiday pay is taxed and has National Insurance deducted like normal pay.' },
    ],
  },

  'irregular-hours-holiday-calculator': {
    howTitle: 'How to calculate irregular hours holiday.',
    rulesTitle: 'Irregular hours holiday rules in the UK.',
    faqTitle: 'Irregular hours holiday FAQs.',
    answer: 'Irregular-hours and part-year workers build up holiday at 12.07% of the hours they work each pay period – 30 hours worked gives 3.621 hours, which rounds up to 4.',
    guideTitle: 'Irregular hours holiday in practice.',
    guide: [
      { h: 'How do you work out 12.07% holiday, step by step?', body: ['- **Step 1:** take the hours worked in the pay period, including overtime. Say 140 hours in a month.', '- **Step 2:** multiply by 12.07% (0.1207). 140 × 0.1207 = 16.898 hours.', '- **Step 3:** round up to the nearest hour if the part-hour is 0.5 or more. 16.898 becomes **17 hours**.', 'Add it to their holiday balance. They can take it from the next pay period.'] },
      { h: 'How is irregular hours holiday paid?', body: ['Two options. Pay holiday when it’s taken, at their average week’s pay over the last 52 weeks in which they were paid. Or use **rolled-up holiday pay**: add 12.07% to each payslip, shown as a separate line, and pay nothing extra when they take leave. Rolled-up pay is only allowed for irregular-hours and part-year workers. ([GOV.UK – Holiday pay](' + G.pay + '))'] },
      { h: 'How much holiday do term-time workers get?', body: ['Part-year workers are paid for only part of the year – for example a school catering assistant who isn’t paid during school holidays. Their holiday builds up at 12.07% of the hours they work in each pay period, so the weeks they don’t work don’t add to it.'] },
      { h: 'When can’t you use the 12.07% method?', body: ['- **Regular-hours workers:** they get 5.6 weeks of their normal working pattern – use the [holiday entitlement calculator](/holiday-entitlement-calculator).', '- **Leave years that started before 1 April 2024:** the old rules applied.', '- **Contracted minimum hours that rarely change:** if the hours are fixed in practice, they may be regular-hours workers.'] },
      { h: 'Can irregular-hours workers carry over holiday?', body: ['If an irregular-hours worker can’t take holiday because of sickness or family leave, they can carry over up to 28 days’ worth. When they leave, pay for any holiday built up but not taken. ([GOV.UK](' + G.calc + '))'] },
    ],
    faqs: [
      { q: 'Can I use 12.07% for staff with regular hours?', a: 'No. Regular-hours staff get 5.6 weeks of their normal working week, and their holiday pay can’t be rolled up.' },
      { q: 'Do irregular-hours workers get bank holidays off?', a: 'There’s no extra right to bank holidays off. If they take a bank holiday off, it comes out of the holiday they’ve built up, unless the contract says otherwise.' },
      { q: 'What happens to irregular hours holiday when someone leaves?', a: 'Pay them for any holiday they’ve built up but not taken. If you’ve used rolled-up holiday pay, they’ve already been paid for it.' },
    ],
  },

  'holiday-accrual-calculator': {
    howTitle: 'How to calculate holiday accrual.',
    rulesTitle: 'Holiday accrual rules when someone leaves.',
    faqTitle: 'Holiday accrual FAQs.',
    answer: 'Accrued holiday = yearly entitlement × days worked in the leave year ÷ days in the year, minus holiday already taken. Leaving on 30 September with 28 days and 15 taken leaves 5.94 days to pay.',
    guideTitle: 'Holiday accrual in common situations.',
    guide: [
      { h: 'How do you calculate accrued holiday for a leaver?', body: ['- **Step 1:** count the days from the start of the leave year to the leaving date. 1 January to 30 September 2026 is 273 days.', '- **Step 2:** multiply the yearly entitlement by that share of the year. 28 × 273 ÷ 365 = 20.94 days.', '- **Step 3:** take off holiday already taken. 20.94 − 15 = **5.94 days** owed.', '- **Step 4:** multiply by a day’s pay. At £120 a day that’s **£713.10** (we use the unrounded 5.9425 days).'] },
      { h: 'How does holiday accrue in the first year of a job?', body: ['In the first year, an employer can use an **accrual system**: one-twelfth of the year’s leave builds up each month and can be taken as it builds up. On 28 days that’s 2.33 days a month, rounded up to the nearest half day. ([GOV.UK](' + G.calc + '))'] },
      { h: 'Can an employer make you use holiday in your notice period?', body: ['An employer can tell a leaver to take their remaining holiday during their notice period, as long as they give notice at least twice as long as the leave. Then there’s nothing left to pay out. ([GOV.UK](' + G.leave + '))'] },
      { h: 'How do you calculate accrued holiday for zero-hours leavers?', body: ['Add up the holiday they built up at 12.07% of hours worked in each pay period this leave year, then take off holiday taken. Pay the rest at their average week’s pay. If you’ve paid rolled-up holiday pay, nothing more is owed.'] },
      { h: 'Is extra contractual holiday paid on leaving?', body: ['The law only requires payment for untaken **statutory** leave. Whether extra contractual days are paid on leaving – and how – depends on the contract. Most employers pay all untaken leave on the same basis.'] },
    ],
    faqs: [
      { q: 'Does holiday keep accruing during the notice period?', a: 'Yes. Employment continues until the last day of notice, so holiday builds up until then – including during garden leave.' },
      { q: 'Does holiday accrue while off sick?', a: 'Yes. Statutory holiday keeps building up during sick leave, however long it lasts.' },
      { q: 'How many days holiday do you accrue each month?', a: 'One-twelfth of the yearly entitlement: 2.33 days a month on 28 days, 1.87 days on 22.4 days.' },
    ],
  },

  'bank-holiday-calculator': {
    howTitle: 'How to calculate bank holiday entitlement for part-time staff.',
    rulesTitle: 'Bank holiday rules in the UK.',
    faqTitle: 'Bank holiday entitlement FAQs.',
    answer: 'There’s no legal right to bank holidays off. If full-timers get them, a fair share for a part-timer is the year’s bank holidays × days worked a week ÷ 5 – 4.8 days for 3 days a week in England in 2027.',
    guideTitle: 'Bank holidays and part-time staff in practice.',
    guide: [
      { h: 'Why are bank holidays unfair to some part-timers?', body: ['Most bank holidays fall on a Monday. In England and Wales in 2027 the 8 bank holidays fall on 5 Mondays, 1 Tuesday and 2 Fridays. Two people who each work 1 day a week get very different amounts if bank holidays are just “given off”:', '- **Monday-only worker:** 5 bank holidays off', '- **Friday-only worker:** 2 bank holidays off', 'A pro rata share for 1 day a week is 8 × 1 ÷ 5 = **1.6 days** – so the Monday worker gets 3.4 days too many and the Friday worker 0.4 too few.'] },
      { h: 'What is the fairest way to give part-timers bank holidays?', body: ['Add the bank holidays to the full-time allowance and pro rata the total. If full-timers get 20 days plus 8 bank holidays (28 days), a 3-day worker gets 28 × 3 ÷ 5 = **16.8 days** in total. They then book off any bank holidays that fall on their working days from that total, like any other day.'] },
      { h: 'Do you get paid extra for working a bank holiday?', body: ['Not by law. Extra pay or a day off in lieu for working a bank holiday is only due if the contract or policy says so. Many retail, care and hospitality contracts treat bank holidays as normal working days.'] },
      { h: 'How many bank holidays do Scotland and Northern Ireland get?', body: ['Scotland has 9 bank holidays in 2027 and Northern Ireland 10, so a pro rata share is higher there: 9 × 3 ÷ 5 = 5.4 days and 10 × 3 ÷ 5 = 6 days for a 3-day worker. Choose the nation in the calculator above. ([GOV.UK – Bank holidays](' + G.bh + '))'] },
      { h: 'Do bank holidays count towards the 28 days?', body: ['For a full-timer, “20 days plus 8 bank holidays” meets the 5.6-week minimum exactly. In a year with an extra bank holiday – such as a royal or state occasion – employers don’t have to give it off unless the contract says so.'] },
    ],
    faqs: [
      { q: 'Can my employer make me work on a bank holiday?', a: 'Yes, if your contract requires it. There’s no legal right to bank holidays off.' },
      { q: 'Do bank holidays count as annual leave?', a: 'They can. Employers can include bank holidays in the 5.6 weeks of statutory leave, or give them on top. Check your contract.' },
      { q: 'How many bank holidays does a 4-day worker get pro rata?', a: 'In England and Wales in 2027: 8 × 4 ÷ 5 = 6.4 days.' },
    ],
  },

  'bank-holidays-2027': {
    rulesTitle: 'Bank holidays 2027 explained.',
    faqTitle: 'Bank holidays 2027 FAQs.',
    answer: 'There are 8 bank holidays in England and Wales in 2027, 9 in Scotland and 10 in Northern Ireland. The first is New Year’s Day, Friday 1 January; Christmas falls on a weekend, so the bank holidays are Monday 27 and Tuesday 28 December.',
    guideTitle: 'Planning around bank holidays in 2027.',
    guide: [
      { h: 'What are the bank holidays in 2027 in England and Wales?', body: ['- Friday 1 January – New Year’s Day', '- Friday 26 March – Good Friday', '- Monday 29 March – Easter Monday', '- Monday 3 May – Early May bank holiday', '- Monday 31 May – Spring bank holiday', '- Monday 30 August – Summer bank holiday', '- Monday 27 December – Christmas Day (substitute day)', '- Tuesday 28 December – Boxing Day (substitute day)', '([GOV.UK – Bank holidays](' + G.bh + '))'] },
      { h: 'How can you get the most days off in 2027?', body: ['- **Easter:** book Tuesday 30 March to Friday 2 April (4 days’ leave) for 10 days off in a row, from Good Friday 26 March to Sunday 4 April.', '- **Christmas:** book Wednesday 29 to Friday 31 December (3 days’ leave) for 10 days off, from Saturday 25 December to Monday 3 January 2028 – the New Year’s Day substitute day in England and Wales.', '- **May:** each bank holiday Monday plus 4 days’ leave gives 9 days off in a row.'] },
      { h: 'How many working days are left after 2027’s bank holidays?', body: ['There are 261 weekdays in 2027. Taking off bank holidays leaves **253 working days** in England and Wales, 252 in Scotland and 251 in Northern Ireland. Count any date range with the [working days calculator](/working-days-calculator).'] },
      { h: 'Do part-time staff get bank holidays in 2027?', body: ['In 2027, 5 of England’s 8 bank holidays fall on a Monday. Part-timers who don’t work Mondays can lose out unless bank holidays are added into everyone’s allowance pro rata. See the [bank holiday calculator](/bank-holiday-calculator).'] },
    ],
    faqs: [
      { q: 'Is 2 January a bank holiday in 2027?', a: 'Only in Scotland. 2 January 2027 is a Saturday, so Scotland’s bank holiday moves to Monday 4 January. England, Wales and Northern Ireland don’t have it.' },
      { q: 'When is St Patrick’s Day bank holiday in 2027?', a: 'Wednesday 17 March 2027, in Northern Ireland only.' },
      { q: 'When is the Battle of the Boyne holiday in 2027?', a: 'Monday 12 July 2027, in Northern Ireland only.' },
      { q: 'When is St Andrew’s Day bank holiday in 2027?', a: 'Tuesday 30 November 2027, in Scotland only.' },
    ],
  },

  'toil-calculator': {
    howTitle: 'How to calculate TOIL.',
    rulesTitle: 'TOIL rules in the UK.',
    faqTitle: 'TOIL FAQs.',
    answer: 'TOIL (time off in lieu) earned = extra hours worked × the rate in your policy, usually hour for hour. Your TOIL balance is what you’ve earned minus what you’ve taken.',
    guideTitle: 'TOIL in practice.',
    guide: [
      { h: 'How do you convert TOIL hours into days?', body: ['Divide the hours by the length of a normal working day. 15 hours of TOIL on 7.5-hour days is **2 days**; on 8-hour days it’s 1.875 days, or 1 day and 7 hours.'] },
      { h: 'Does TOIL affect the minimum wage?', body: ['If extra hours are given as TOIL instead of pay, check that average pay for all the hours worked in the pay period still meets the [minimum wage](/minimum-wage-calculator). Unpaid extra hours can push a low-paid worker below it, even if time off is promised later.'] },
      { h: 'Can TOIL replace annual leave?', body: ['TOIL is separate from statutory annual leave. It can’t be used to replace any of the 5.6 weeks of paid holiday, and holiday can’t be cut because someone has TOIL.'] },
      { h: 'How does TOIL work for part-time staff?', body: ['Part-timers who work extra hours up to full-time hours are often given TOIL hour for hour, with enhanced rates only for hours beyond full-time. Whatever the policy is, apply it the same way to comparable full-timers and part-timers.'] },
      { h: 'Should TOIL have limits?', body: ['Most policies cap the balance (for example 2 days), set a deadline for using it (for example within 3 months) and say whether unused TOIL is paid or lost. Without a written policy, disputes are hard to settle.'] },
    ],
    faqs: [
      { q: 'Does TOIL count towards the 48-hour week?', a: 'The extra hours worked do count as working time. Time off taken as TOIL isn’t working time. Check averages with the [working time directive calculator](/working-time-calculator).' },
      { q: 'Can TOIL be paid out instead?', a: 'Only if the policy or contract allows it. Some employers pay out unused TOIL at the end of the year or when someone leaves.' },
      { q: 'Is TOIL time and a half?', a: 'Only if the policy says so. Hour for hour is most common.' },
    ],
  },
};
