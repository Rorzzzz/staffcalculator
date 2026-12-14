// Page content: Time & hours.
export default {
  'hours-calculator': {
    lead: 'Take the start time from the finish time, then subtract unpaid breaks. If the finish time is earlier than the start, the shift ran past midnight.',
    formula: { expr: 'finish time − start time − breaks', note: 'Decimal hours: minutes ÷ 60. 7h 45m = 7.75 hours.' },
    example: { text: 'A night shift from 22:00 to 06:00 with a 30-minute unpaid break: 8 hours − 30 minutes = 7 hours 30 minutes, or 7.5 decimal hours.', value: '7.5', unit: 'hours' },
    rulesTitle: 'Working hours rules.',
    sections: [
      { h: 'Rest breaks', body: ['Workers over 18 are entitled to one uninterrupted 20-minute break if they work more than 6 hours a day. Young workers get 30 minutes if they work more than 4.5 hours. The break doesn’t have to be paid. ([GOV.UK – Rest breaks](https://www.gov.uk/rest-breaks-work))'] },
      { h: 'What counts as working time', body: ['Working time includes job-related training, travel that’s part of the job, working lunches and time on call at the workplace. Unpaid lunch breaks and commuting to a fixed workplace don’t count. ([GOV.UK](https://www.gov.uk/maximum-weekly-working-hours/calculating-your-working-hours))'] },
      { h: 'Decimal hours for payroll', body: ['Payroll usually needs decimal hours: 15 minutes = 0.25, 30 = 0.5, 45 = 0.75. Multiply decimal hours by the hourly rate for pay.'] },
    ],
    faqs: [
      { q: 'How do I calculate hours worked?', a: 'Subtract the start time from the finish time and take off unpaid breaks. 09:00 to 17:30 with a 30-minute lunch = 8 hours.' },
      { q: 'How do I convert minutes to decimal hours?', a: 'Divide the minutes by 60. 20 minutes = 0.33 hours, 45 minutes = 0.75 hours.' },
      { q: 'How do I calculate hours for a night shift?', a: 'Enter the times as normal. If the finish is earlier than the start, we add 24 hours. 20:00 to 04:00 is 8 hours.' },
      { q: 'Is my lunch break paid?', a: 'Only if your contract says so. The legal 20-minute break doesn’t have to be paid.' },
    ],
  },

  'timesheet-calculator': {
    lead: 'Add up each day’s hours (finish − start − breaks) to get the week’s total. Hours over the overtime threshold can be paid at a higher rate.',
    formula: { expr: 'Σ (finish − start − break) for each day', note: 'Overtime = total hours − overtime threshold. Pay = basic hours × rate + overtime hours × rate × multiplier.' },
    example: { text: 'Five days of 08:00–16:30 with 30-minute breaks = 40 hours. With overtime after 37.5 hours at time and a half on £12: 37.5 × £12 + 2.5 × £18 = £495.', value: '40', unit: 'hours this week' },
    rulesTitle: 'Timesheets and the law.',
    sections: [
      { h: 'The 48-hour week', body: ['Workers can’t work more than 48 hours a week on average, normally over 17 weeks, unless they opt out. Under-18s can’t work more than 8 hours a day or 40 hours a week. ([GOV.UK – Maximum weekly hours](https://www.gov.uk/maximum-weekly-working-hours))'] },
      { h: 'Breaks', body: ['A 20-minute break is due for days of more than 6 hours (30 minutes over 4.5 hours for under-18s). ([GOV.UK – Rest breaks](https://www.gov.uk/rest-breaks-work))'] },
      { h: 'Keeping records', body: ['Employers need to keep some records of working hours to show they meet the working time limits, and records for minimum wage purposes.'] },
    ],
    faqs: [
      { q: 'How do I add up hours on a timesheet?', a: 'Work out each day’s hours (finish − start − unpaid breaks) and add them together. Enter each day above.' },
      { q: 'How do I calculate overtime on a timesheet?', a: 'Take the overtime threshold (for example 37.5 hours) away from the total. Anything above is overtime.' },
      { q: 'What is a time card calculator?', a: 'Another name for a timesheet calculator – it totals clock-in and clock-out times for the week.' },
      { q: 'Should breaks be deducted?', a: 'Deduct unpaid breaks only. If breaks are paid under your contract, enter 0.' },
    ],
  },

  'working-days-calculator': {
    lead: 'Count every day in the range, then take off non-working days (usually Saturday and Sunday) and bank holidays for the part of the UK you’re in.',
    formula: { expr: 'calendar days − weekend days − bank holidays', note: 'Both the start and end dates are included. Bank holidays differ between England & Wales, Scotland and Northern Ireland.' },
    example: { text: 'From Monday 21 December 2026 to Friday 1 January 2027 in England: 10 weekdays, minus Christmas Day, the Boxing Day substitute (28 Dec) and New Year’s Day = 7 working days.', value: '7', unit: 'working days' },
    rulesTitle: 'Working days and bank holidays.',
    sections: [
      { h: 'Bank holidays by nation', body: ['England and Wales have 8 bank holidays a year, Scotland 9 and Northern Ireland 10. When one falls on a weekend, a substitute weekday is given. ([GOV.UK – Bank holidays](https://www.gov.uk/bank-holidays))'] },
      { h: 'Business days', body: ['“Business days” and “working days” usually mean Monday to Friday, excluding bank holidays. If you work different days, choose them above.'] },
      { h: 'Notice and deadlines', body: ['Statutory notice periods are in calendar weeks, not working days – see the [notice period calculator](/notice-period-calculator).'] },
    ],
    faqs: [
      { q: 'How many working days are there in 2027?', a: 'In England and Wales: 261 weekdays minus 8 bank holidays = 253 working days.' },
      { q: 'Does this include the start and end date?', a: 'Yes, both dates are counted if they’re working days.' },
      { q: 'How do I add working days to a date?', a: 'Choose “Add working days” above and enter the number of days. We skip weekends and bank holidays.' },
      { q: 'Are bank holidays working days?', a: 'Not usually. Most businesses treat them as non-working days, but there’s no legal right to have them off.' },
    ],
  },

  'shift-pattern-calculator': {
    lead: 'A rotating shift pattern repeats every few days. Average shifts per week = shifts on in the cycle ÷ days in the cycle × 7.',
    formula: { expr: 'shifts on ÷ cycle length × 7 × shift hours', note: 'Holiday in shifts = 5.6 × average shifts per week (max 28).' },
    example: { text: '4 on, 4 off with 12-hour shifts: 4 ÷ 8 × 7 = 3.5 shifts a week, 42 hours a week. Holiday: 5.6 × 3.5 = 19.6 shifts (235.2 hours).', value: '42', unit: 'hours a week' },
    rulesTitle: 'Shift work rules.',
    sections: [
      { h: 'Rest between shifts', body: ['Workers are entitled to 11 hours’ rest between working days and either 24 hours off each week or 48 hours each fortnight. Some shift workers can get compensatory rest instead. ([GOV.UK – Rest breaks](https://www.gov.uk/rest-breaks-work))'] },
      { h: 'Night workers', body: ['Staff who regularly work at least 3 hours between 11pm and 6am are night workers. They must not work more than an average of 8 hours in 24, usually over 17 weeks, and can’t opt out. ([GOV.UK – Night working](https://www.gov.uk/night-working-hours/hours-and-limits))'] },
      { h: 'Holiday for shift workers', body: ['Holiday is 5.6 weeks of their working pattern. Using hours avoids unfairness when shifts are long. See the [holiday entitlement calculator](/holiday-entitlement-calculator).'] },
    ],
    faqs: [
      { q: 'How many hours is 4 on 4 off?', a: 'With 12-hour shifts, 42 hours a week on average (3.5 shifts × 12).' },
      { q: 'What is a 2-2-3 shift pattern?', a: 'Also called the Panama schedule: 2 days on, 2 off, 3 on, 2 off, 2 on, 3 off over 14 days – 7 shifts a fortnight.' },
      { q: 'How much holiday do 4 on 4 off workers get?', a: '5.6 × 3.5 = 19.6 shifts a year. With 12-hour shifts that’s 235.2 hours.' },
      { q: 'Is 4 on 4 off over the 48-hour limit?', a: 'With 12-hour shifts it averages 42 hours a week, so it’s within the 48-hour average.' },
    ],
  },

  'working-time-calculator': {
    lead: 'The Working Time Regulations limit average working time to 48 hours a week, normally averaged over a 17-week reference period.',
    formula: { expr: '(A + B) ÷ C', note: 'A = hours worked in the reference period. B = hours worked straight after it to make up for days off on holiday, sick or family leave. C = weeks in the period (usually 17).' },
    example: { text: 'Owen worked 850 hours in 17 weeks with no leave: 850 ÷ 17 = 50 hours a week – over the 48-hour average unless he’s opted out.', value: '50', unit: 'hours a week' },
    rulesTitle: 'The 48-hour week.',
    sections: [
      { h: 'The limit', body: ['You can’t work more than 48 hours a week on average, normally over 17 weeks. The period can be extended to 52 weeks by agreement, for example with a trade union. Under-18s can’t average – they can’t work more than 40 hours in any week. ([GOV.UK](https://www.gov.uk/maximum-weekly-working-hours/calculating-your-working-hours))'] },
      { h: 'Leave doesn’t count as zero', body: ['Paid or unpaid holiday, sick leave and maternity, paternity or adoption leave don’t count as working time. Replace those days with the hours worked in the same number of days straight after the reference period (B in the formula).'] },
      { h: 'Opting out', body: ['Workers aged 18 or over can choose to opt out of the 48-hour limit in writing. Some jobs, like the armed forces and some security work, have exceptions. Night workers can’t opt out of the night work limit.'] },
      { h: 'More than one job', body: ['Combined hours across all jobs shouldn’t average more than 48 a week, unless you opt out.'] },
    ],
    faqs: [
      { q: 'What is the working time directive?', a: 'The EU rules that became the UK’s Working Time Regulations 1998: the 48-hour average week, rest breaks, daily and weekly rest and paid holiday.' },
      { q: 'Can I work more than 48 hours in one week?', a: 'Yes, as long as the average over the reference period (usually 17 weeks) is 48 or less.' },
      { q: 'Does overtime count?', a: 'Paid overtime and unpaid overtime you’re asked to do both count. Unpaid overtime you volunteer for doesn’t.' },
      { q: 'Can my employer make me opt out?', a: 'No. Opting out is your choice and you can cancel it with notice (at least 7 days, or up to 3 months if agreed).' },
    ],
  },

  'rest-break-calculator': {
    lead: 'Adult workers get a 20-minute break in a working day of more than 6 hours, 11 hours’ rest between working days and 24 hours off a week. Under-18s get more.',
    formula: { expr: 'shift > 6 hours → 20-minute break', note: 'Under 18: over 4.5 hours → 30 minutes. Daily rest: 11 hours (12 for under-18s). Weekly rest: 24 hours (48 for under-18s).' },
    example: { text: 'Ella works 09:00–17:00, an 8-hour day, so she’s entitled to a 20-minute break. Her next shift can’t start before 04:00 the next morning (17:00 + 11 hours).', value: '20', unit: 'minute break' },
    rulesTitle: 'Rest break rules.',
    sections: [
      { h: 'Adults (18 and over)', body: ['- One uninterrupted 20-minute rest break if working more than 6 hours a day. It doesn’t have to be paid.', '- 11 hours’ rest between working days.', '- Either 24 hours off each week or 48 hours each fortnight.', '([GOV.UK – Rest breaks](https://www.gov.uk/rest-breaks-work))'] },
      { h: 'Young workers (under 18)', body: ['- A 30-minute break if they work more than 4.5 hours (one continuous break if possible).', '- 12 hours’ daily rest and 48 hours’ weekly rest.', '- No more than 8 hours a day or 40 hours a week.', '([GOV.UK – Young workers](https://www.gov.uk/rest-breaks-work/young-workers))'] },
      { h: 'Exceptions', body: ['Some jobs and situations allow different arrangements, with compensatory rest instead – for example some shift work or emergencies. Domestic workers in a private house aren’t entitled to rest breaks for health and safety reasons.'] },
    ],
    faqs: [
      { q: 'How long is a break for a 6-hour shift?', a: 'For exactly 6 hours, none is required by law – the 20-minute break applies when you work more than 6 hours.' },
      { q: 'How long is a break for an 8-hour shift?', a: 'At least 20 minutes, uninterrupted. Many contracts give more.' },
      { q: 'Are breaks paid?', a: 'Only if your contract says so. The legal minimum break doesn’t have to be paid.' },
      { q: 'Can I take my break at the end of my shift?', a: 'The break should be during the working day, not at the start or end, and you should be able to leave your workstation.' },
    ],
  },
};
