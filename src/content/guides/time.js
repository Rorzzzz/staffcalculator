// Extra page content (owner request 14 Dec 2026): search-style headings, one-line answers,
// situation guides and more FAQs. Merged over src/content/time.js. Example figures are worked
// out with src/lib/calc/time.js and the GOV.UK bank holiday data.
const WT = 'https://www.gov.uk/maximum-weekly-working-hours';
const RB = 'https://www.gov.uk/rest-breaks-work';

export default {
  'hours-calculator': {
    howTitle: 'How to calculate hours worked.',
    rulesTitle: 'Working hours rules in the UK.',
    faqTitle: 'Hours calculator FAQs.',
    answer: 'Hours worked = finish time − start time − unpaid breaks. 09:00 to 17:30 with a 30-minute lunch is 8 hours (8.0 in decimal).',
    guideTitle: 'Working out hours in practice.',
    guide: [
      { h: 'What is 15, 20 or 45 minutes in decimal hours?', body: ['- 5 minutes = **0.08**', '- 10 minutes = **0.17**', '- 15 minutes = **0.25**', '- 20 minutes = **0.33**', '- 30 minutes = **0.5**', '- 40 minutes = **0.67**', '- 45 minutes = **0.75**', '- 50 minutes = **0.83**', 'So 7 hours 45 minutes is 7.75 hours, and 7 hours 20 minutes is 7.33 hours.'] },
      { h: 'How do you work out pay from hours worked?', body: ['Multiply the decimal hours by the hourly rate. 7 hours 45 minutes at £12.71 an hour is 7.75 × £12.71 = **£98.50**. Don’t multiply 7.45 by the rate – that would underpay by 18 minutes.'] },
      { h: 'How do you work out hours for shifts that cross midnight?', body: ['If the finish time is earlier than the start time, add 24 hours to the finish. 22:00 to 06:00 is (6 + 24) − 22 = 8 hours, minus any unpaid break. Our calculator does this automatically.'] },
      { h: 'How do you add up hours for a week?', body: ['Work out each day separately, then add the days together. For a full week with overtime, use the [timesheet calculator](/timesheet-calculator).'] },
      { h: 'Can employers round clock-in times?', body: ['Some employers round clock times to the nearest 5 or 15 minutes. If rounding always goes in the employer’s favour, the lost minutes are still working time – and for low-paid staff they can take pay below the [minimum wage](/minimum-wage-calculator).'] },
    ],
    faqs: [
      { q: 'How many hours is 9 to 5?', a: '8 hours, or 7.5 hours if there’s an unpaid 30-minute lunch.' },
      { q: 'How many hours is 8 to 4?', a: '8 hours from 08:00 to 16:00, minus any unpaid break.' },
      { q: 'How do I add hours and minutes together?', a: 'Add the hours and the minutes separately, then turn every 60 minutes into an hour. 3h 45m + 4h 30m = 7h 75m = 8h 15m (8.25 hours).' },
    ],
  },

  'timesheet-calculator': {
    howTitle: 'How to calculate timesheet hours.',
    rulesTitle: 'Timesheets and the law.',
    faqTitle: 'Timesheet calculator FAQs.',
    answer: 'Add each day’s hours (finish − start − unpaid breaks) to get the weekly total; hours over the overtime threshold are overtime. Five days of 08:00–16:30 with 30-minute breaks is 40 hours.',
    guideTitle: 'Timesheets in practice.',
    guide: [
      { h: 'What does a completed weekly timesheet look like?', body: ['- Monday 08:00–16:30, 30-minute break: **8 hours**', '- Tuesday 08:00–17:00, 30-minute break: **8.5 hours**', '- Wednesday 08:00–16:30, 30-minute break: **8 hours**', '- Thursday 08:00–18:00, 45-minute break: **9.25 hours**', '- Friday 08:00–14:00, no break: **6 hours**', 'Total: **39.75 hours**. With overtime after 37.5 hours, 2.25 hours are overtime.'] },
      { h: 'Daily or weekly overtime?', body: ['Some contracts pay overtime after a set number of hours a day (for example after 8 hours), others only after the weekly total (for example after 37.5 hours). Check which applies – our calculator uses a weekly threshold.'] },
      { h: 'What should a timesheet include?', body: ['- Employee name and the week or period covered', '- Start and finish times for each day, and breaks taken', '- Total hours, overtime hours and any leave or sickness', '- Sign-off by the employee and manager'] },
      { h: 'What hours must go on a timesheet?', body: ['Timesheets are the evidence that pay meets the minimum wage. Include all working time – such as compulsory training, handovers and time spent setting up – not just “productive” hours.'] },
      { h: 'How long should you keep timesheets?', body: ['Employers need records to show they meet the 48-hour limit and minimum wage rules. Keep working time records for at least 2 years and pay records for longer – HMRC can check minimum wage records going back 6 years. ([GOV.UK – Maximum weekly hours](' + WT + '))'] },
    ],
    faqs: [
      { q: 'How do I calculate a time card with lunch breaks?', a: 'Subtract each unpaid break from that day’s hours before adding the days up. Enter the break in minutes in each row above.' },
      { q: 'Can my employer deduct breaks I didn’t take?', a: 'They shouldn’t deduct an unpaid break you didn’t actually get. Tell your employer, as you’re also entitled to a 20-minute break on shifts over 6 hours.' },
      { q: 'How do I record night shifts on a timesheet?', a: 'Enter the real start and finish times. If the finish is earlier than the start, the calculator counts it as finishing the next day.' },
    ],
  },

  'working-days-calculator': {
    howTitle: 'How to count working days.',
    rulesTitle: 'Working days and bank holidays.',
    faqTitle: 'Working days FAQs.',
    answer: 'Working days = calendar days − weekend days − bank holidays. There are 253 working days in England and Wales in 2027 (261 weekdays minus 8 bank holidays).',
    guideTitle: 'Working days in 2027.',
    guide: [
      { h: 'How many working days are in each month of 2027?', body: ['- January: **20** · February: **20** · March: **21**', '- April: **22** · May: **19** · June: **22**', '- July: **22** · August: **21** · September: **22**', '- October: **21** · November: **22** · December: **21**', 'Total: **253 working days**.'] },
      { h: 'How many working days are there in Scotland and Northern Ireland?', body: ['Scotland has 9 bank holidays in 2027 (including 4 January and St Andrew’s Day), so **252 working days**. Northern Ireland has 10 (including St Patrick’s Day and the Battle of the Boyne), so **251 working days**. Choose the nation in the calculator above.'] },
      { h: 'How do you count working days for part-time staff?', body: ['Choose only the days someone works. A Monday-to-Wednesday worker has fewer working days than 3 × the weeks, because more bank holidays fall on Mondays.'] },
      { h: 'Do deadlines use working days or calendar days?', body: ['Check which the deadline uses. Statutory notice periods count calendar weeks, including weekends. Many contracts and invoices use working days. Payment terms like “30 days” usually mean calendar days unless they say otherwise.'] },
      { h: 'How do you work out a deadline in working days?', body: ['To find a date a set number of working days ahead – for example 10 working days from today – choose “Add working days”. We skip weekends and bank holidays for the nation you choose.'] },
    ],
    faqs: [
      { q: 'How many working days are in a year?', a: 'About 252–253 in England and Wales: 260 or 261 weekdays minus 8 bank holidays. In 2027 it’s 253.' },
      { q: 'How many working days are there in a month?', a: 'Usually 19 to 23. In 2027 it ranges from 19 (May) to 22 (April, June, July, September and November) in England and Wales.' },
      { q: 'Is Saturday a working day?', a: 'Not in the usual Monday-to-Friday count. If you work Saturdays, tick it in the calculator.' },
    ],
  },

  'shift-pattern-calculator': {
    howTitle: 'How to calculate shift pattern hours.',
    rulesTitle: 'Shift work rules in the UK.',
    faqTitle: 'Shift pattern FAQs.',
    answer: 'Average hours a week = shifts on ÷ days in the cycle × 7 × shift length. 4 on 4 off with 12-hour shifts averages 42 hours a week.',
    guideTitle: 'Common shift patterns compared.',
    guide: [
      { h: 'How many hours a week are common shift patterns?', body: ['- **4 on 4 off, 12-hour shifts:** 3.5 shifts a week, **42 hours**', '- **3 on 3 off, 12-hour shifts:** 3.5 shifts a week, **42 hours**', '- **2-2-3 (Panama), 12-hour shifts:** 7 shifts a fortnight, **42 hours**', '- **4 on 3 off, 10-hour shifts:** 4 shifts a week, **40 hours**', '- **4 on 4 off, 10-hour shifts:** 3.5 shifts a week, **35 hours**', '- **5 on 2 off, 8-hour shifts:** 5 shifts a week, **40 hours**'] },
      { h: 'How much holiday do shift workers get?', body: ['Holiday is 5.6 weeks of the working pattern. On 4 on 4 off that’s 5.6 × 3.5 = **19.6 shifts** a year; with 12-hour shifts, 235.2 hours. Booking holiday in hours avoids arguments when shift lengths vary. The 28-day cap is measured in days, so it rarely applies to long-shift patterns.'] },
      { h: 'Do shift workers get bank holidays?', body: ['Rotas don’t line up with bank holidays, so some shift workers would get more off than others. The fair method is to add a pro rata share of bank holidays to everyone’s allowance – see the [bank holiday calculator](/bank-holiday-calculator).'] },
      { h: 'What are the rules for night shifts?', body: ['Night workers (who regularly work at least 3 hours between 11pm and 6am) mustn’t average more than 8 hours in 24, and must be offered a free health assessment before starting nights and regularly after. ([GOV.UK – Night working](https://www.gov.uk/night-working-hours))'] },
      { h: 'How much rest do you need between shifts?', body: ['Workers need 11 hours’ rest between working days. Quick changeovers – such as a late shift followed by an early – can break this unless an exception and compensatory rest apply. Check with the [rest break calculator](/rest-break-calculator).'] },
    ],
    faqs: [
      { q: 'How many days a year do you work on 4 on 4 off?', a: 'About 182.5 shifts a year before holiday (365 ÷ 8 × 4), or about 163 after 19.6 shifts of holiday.' },
      { q: 'What is a continental shift pattern?', a: 'A rotating pattern covering 24 hours a day, 7 days a week, usually mixing day and night shifts – such as 2 days, 2 nights, 4 off.' },
      { q: 'Are 12-hour shifts legal in the UK?', a: 'Yes, as long as workers get their rest breaks, 11 hours between shifts and weekly rest, and don’t average more than 48 hours a week unless they’ve opted out.' },
    ],
  },

  'working-time-calculator': {
    howTitle: 'How to calculate average weekly working hours.',
    rulesTitle: 'The 48-hour week rules.',
    faqTitle: 'Working time directive FAQs.',
    answer: 'The Working Time Regulations limit average working time to 48 hours a week, usually averaged over 17 weeks. Total hours ÷ 17 must be 48 or less unless you’ve opted out.',
    guideTitle: 'Working time averages worked through.',
    guide: [
      { h: 'How do you work out the 48-hour average with holiday?', body: ['Owen works 810 hours in the 16 weeks he’s at work during a 17-week reference period, and takes 1 week’s holiday. He then works 45 hours in the 5 working days straight after the period. Average = (810 + 45) ÷ 17 = **50.29 hours a week** – over the limit unless he’s opted out.'] },
      { h: 'What counts as working time?', body: ['- Counts: job-related training, travel that’s part of the job, working lunches, time on call at the workplace, paid and unpaid overtime you’re asked to do.', '- Doesn’t count: unpaid lunch breaks, commuting to a normal workplace, on-call time away from the workplace when not working, voluntary unpaid overtime. ([GOV.UK](' + WT + '))'] },
      { h: 'Can the 17-week reference period be longer?', body: ['The normal period is 17 weeks. It’s 26 weeks for some jobs that need continuity, such as hospitals, security and some agriculture, and can be up to 52 weeks under a workforce or collective agreement.'] },
      { h: 'Which jobs are excluded from the 48-hour week?', body: ['The 48-hour limit doesn’t apply to the armed forces, emergency services and police in some situations, security and surveillance roles, domestic servants in a private home, or people who can choose their own hours (such as some senior managers). Some transport workers have their own rules.'] },
      { h: 'How many hours can under-18s work?', body: ['Young workers can’t average their hours. They can’t work more than 8 hours a day or 40 hours a week, and can’t opt out.'] },
    ],
    faqs: [
      { q: 'How do I opt out of the 48-hour week?', a: 'Sign a written opt-out agreement with your employer. It must be voluntary, and you can cancel it with at least 7 days’ notice (or up to 3 months if your agreement says so).' },
      { q: 'Does holiday count as working time?', a: 'No. Holiday, sick leave and family leave are replaced in the average by the hours worked straight after the reference period.' },
      { q: 'Can I be sacked for refusing to opt out?', a: 'No. You can’t be dismissed or treated unfairly for refusing to sign an opt-out.' },
    ],
  },

  'rest-break-calculator': {
    howTitle: 'How to work out rest break entitlement.',
    rulesTitle: 'Rest break rules in the UK.',
    faqTitle: 'Rest break FAQs.',
    answer: 'Workers 18 and over get a 20-minute break when they work more than 6 hours, 11 hours’ rest between working days, and 24 hours off each week (or 48 hours a fortnight).',
    guideTitle: 'Rest breaks for common shifts.',
    guide: [
      { h: 'How long a break do you get for your shift length?', body: ['- **6 hours or less:** no legal break required', '- **More than 6 hours** (for example 6 hours 15 minutes, 8 hours or 12 hours): **one 20-minute break**, uninterrupted, during the shift', 'The law only requires one 20-minute break, however long the shift – but many contracts give more, and health and safety rules may require more for some work.'] },
      { h: 'What breaks do under-18s get?', body: ['A 30-minute break if they work more than 4.5 hours. If they have two jobs, the hours are added together. They also get 12 hours’ rest between working days and 48 hours off each week. ([GOV.UK – Young workers](https://www.gov.uk/rest-breaks-work/young-workers))'] },
      { h: 'How does the 11-hour rest rule work?', body: ['Count 11 hours from the end of one shift. A shift ending at 23:00 means the next can’t start before 10:00 the next day. A late finishing at 22:00 followed by an early starting at 06:00 gives only 8 hours, so it breaks the rule unless an exception applies.'] },
      { h: 'What is compensatory rest?', body: ['Some workers – such as shift workers changing shift, or people in jobs needing round-the-clock cover – can miss a break or daily rest, but must get the same amount of rest later (compensatory rest). ([GOV.UK](' + RB + '))'] },
      { h: 'Do drivers have different break rules?', body: ['Lorry, bus and coach drivers follow drivers’ hours rules, which have their own breaks (for example 45 minutes after 4.5 hours’ driving under the assimilated EU rules). Check GOV.UK’s drivers’ hours guidance if you drive for work.'] },
    ],
    faqs: [
      { q: 'Do I get a break on a 12-hour shift?', a: 'At least one 20-minute break by law. Most employers give more on 12-hour shifts, often an hour in total.' },
      { q: 'Can I skip my break and leave early?', a: 'The break should be taken during the working day, not tagged on to the start or end. Your employer can agree different arrangements, but can’t remove the break entirely.' },
      { q: 'Are smoking breaks a legal right?', a: 'No. There’s no legal right to smoking breaks; it’s up to the employer.' },
    ],
  },
};
