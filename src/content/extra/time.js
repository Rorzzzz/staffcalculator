// Second content round (owner request 14 Dec 2026): only material that isn't already on each page.
// Facts checked on GOV.UK on 14 Dec 2026; figures worked out with src/lib/calc and src/data/bankHolidays.js.
const L = {
  hours: 'https://www.gov.uk/maximum-weekly-working-hours',
  trib: 'https://www.gov.uk/employment-tribunals',
  flex: 'https://www.gov.uk/flexible-working',
  staffRed: 'https://www.gov.uk/staff-redundant',
};

export default {
  'hours-calculator': {
    extra: [
      {
        title: 'Hours calculations for payroll.',
        items: [
          { h: 'How do you turn decimal hours back into hours and minutes?', body: ['Multiply the part after the decimal point by 60. 7.8 hours is 7 hours and 0.8 × 60 = 48 minutes, so **7h 48m** – not 7h 80m. 8.25 hours is 8h 15m.'] },
          { h: 'Why do rounded decimals cause small underpayments?', body: ['20 minutes is 0.3333 hours, often rounded to 0.33. Over 20 shifts that’s 6.6 hours paid instead of 6.67 – about 4 minutes lost each month. Add up the minutes first and divide by 60 once at the end.'] },
          { h: 'Do paid breaks count in hours worked?', body: ['For pay, yes – if the contract pays the break, include it. For the legal 20-minute break and the 48-hour limit, a break isn’t working time even if it’s paid.'] },
          { h: 'Does travel time count?', body: ['Travel between jobs or sites during the day counts as working time. Commuting from home to a fixed workplace doesn’t. For workers with no fixed workplace, such as home care staff, travel to the first and from the last appointment can count too.'] },
        ],
      },
    ],
  },

  'timesheet-calculator': {
    extra: [
      {
        title: 'Timesheet problems and how to fix them.',
        items: [
          { h: 'Does holiday count towards the overtime threshold?', body: ['It depends on the contract. Many say overtime is only paid once hours actually worked pass the threshold, so a week with a day’s holiday may have no overtime even if paid hours reach 37.5. Check the wording before paying it either way.'] },
          { h: 'Which week does a night shift belong to?', body: ['Decide a rule and use it every time – usually the week the shift starts in. With weeks running Monday to Sunday, a shift from 22:00 Sunday to 06:00 Monday then counts in full in the week that ended on Sunday.'] },
          { h: 'Missing clock-outs and edited times', body: ['Ask the worker and their manager to confirm the right time and note who changed it and why. A clear record of changes protects both sides if pay is questioned later.'] },
          { h: 'Time that isn’t on the timesheet', body: ['Briefings before a shift, handovers and closing up are working time. If they’re required but not recorded, low-paid staff can end up below the minimum wage.'] },
        ],
      },
    ],
  },

  'working-days-calculator': {
    extra: [
      {
        title: 'Working days for common deadlines and pay periods.',
        items: [
          { h: 'Which employment deadlines use calendar days?', body: ['Most employment deadlines are in calendar days, weeks or months, not working days:', '- Collective redundancy consultation: at least 30 or 45 days before the first dismissal. ([GOV.UK](' + L.staffRed + '))', '- Flexible working decisions: within 2 months of the request. ([GOV.UK](' + L.flex + '))', '- Employment tribunal claims: usually 6 months for problems on or after 1 October 2026. ([GOV.UK](' + L.trib + '))', '- Answering a subject access request for personal data: 1 month.'] },
          { h: 'How many working days are in a tax year?', body: ['From 6 April 2026 to 5 April 2027 there are **252 working days** in England and Wales. The 2027/28 tax year (6 April 2027 to 5 April 2028) has **256**, because Easter 2028 falls after 5 April. In Scotland it’s 251 and 254; in Northern Ireland 250 and 254.'] },
          { h: 'Why do part-timers on different days get different totals?', body: ['In 2027 in England and Wales, someone working Monday to Wednesday has **150** working days after bank holidays, but someone working Wednesday to Friday has **155** – because 5 bank holidays fall on a Monday and 2 on a Friday. Pick the actual days in the calculator rather than multiplying.'] },
        ],
      },
    ],
  },

  'shift-pattern-calculator': {
    extra: [
      {
        title: 'Shift pattern examples.',
        items: [
          { h: 'How much overtime fits in a 4 on 4 off pattern?', body: ['4 on 4 off with 12-hour shifts averages 42 hours a week. One extra 12-hour shift a fortnight adds 6 hours a week, taking the average to exactly **48** – the legal limit. Any more needs a signed opt-out.'] },
          { h: 'How do annualised hours work for shift workers?', body: ['Instead of a weekly figure, the contract sets hours for the year. 4 on 4 off at 12 hours is 42 × 52 = **2,184 hours** a year. Taking off 5.6 weeks of holiday (235.2 hours) leaves 1,948.8 hours to be rostered.'] },
          { h: 'Is there extra pay for nights or weekends?', body: ['Not by law. Shift premiums are set by the contract. If they’re paid regularly, they usually count as part of normal pay for holiday pay in the first 4 weeks of leave.'] },
        ],
      },
    ],
  },

  'working-time-calculator': {
    extra: [
      {
        title: 'Working time in busy seasons and second jobs.',
        items: [
          { h: 'Can you work 58 hours a week in a busy season?', body: ['Yes, if the average works out. Over 17 weeks, 48 hours a week allows 816 hours. 8 weeks at 58 hours uses 464, leaving 352 for the other 9 weeks – an average of **39.11 hours** a week. Anything more needs an opt-out.'] },
          { h: 'What about two jobs?', body: ['The limit applies to total hours across all jobs. 30 hours in one job and 25 in another is 55 a week – over the limit unless the worker opts out. Employers should ask new staff about other work. ([GOV.UK](' + L.hours + '))'] },
          { h: 'What records should be kept?', body: ['Employers must keep a record of everyone who has opted out, and enough records of hours to show the limits are met for those who haven’t. ([GOV.UK](' + L.hours + '))'] },
        ],
      },
    ],
  },

  'rest-break-calculator': {
    extra: [
      {
        title: 'Rest breaks in practice.',
        items: [
          { h: 'What if you’re too busy to take your break?', body: ['The employer must make sure you can take it – a policy that offers a break you never get to take isn’t enough. If you’re refused a break you’re entitled to, you can raise a grievance and complain to an employment tribunal, usually within 6 months. ([GOV.UK](' + L.trib + '))'] },
          { h: 'Do split shifts need a break?', body: ['A long unpaid gap in the middle of a split shift – say 2 hours between a morning and an evening shift – normally counts as the break, as long as you’re free to leave and do what you like.'] },
          { h: 'Breaks for pregnant and breastfeeding workers', body: ['Employers must provide suitable somewhere to rest for workers who are pregnant or breastfeeding, and may need to give more breaks after a risk assessment.'] },
          { h: 'Example: an under-18 on a 6-hour shift', body: ['A 17-year-old working 09:00 to 15:00 works more than 4.5 hours, so they need a **30-minute** break during the shift. They also need 12 hours’ rest before their next shift and can’t work more than 8 hours in the day.'] },
        ],
      },
    ],
  },
};
