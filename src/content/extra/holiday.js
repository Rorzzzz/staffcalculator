// Second content round (owner request 14 Dec 2026): only material that isn't already on each page –
// special cases, law changes, mistakes, disputes and new worked examples. No filler.
// Facts checked on GOV.UK / legislation.gov.uk on 14 Dec 2026; figures worked out with src/lib/calc
// and src/data/bankHolidays.js.
const L = {
  rights: 'https://www.gov.uk/holiday-entitlement-rights',
  agency: 'https://www.gov.uk/agency-workers-your-rights',
  trib: 'https://www.gov.uk/employment-tribunals',
  ec: 'https://www.acas.org.uk/early-conciliation/how-early-conciliation-works',
  limit: 'https://www.legislation.gov.uk/uksi/2014/3322/made',
  bh: 'https://www.gov.uk/bank-holidays',
  pt: 'https://www.gov.uk/part-time-worker-rights',
};

export default {
  'holiday-entitlement-calculator': {
    extra: [
      {
        title: 'Holiday entitlement in less common situations.',
        items: [
          { h: 'Do agency workers get the same holiday?', body: ['Agency workers get 5.6 weeks’ paid holiday from their first day, paid by the agency. After **12 weeks** in the same job they also get the same holiday as staff employed directly by the hirer, so if the hirer’s staff get 33 days, the agency worker should too, pro rata. ([GOV.UK – Agency workers](' + L.agency + '))'] },
          { h: 'How much holiday is there on a short contract?', body: ['Holiday builds up from the first day, however short the job. A 3-month contract on a 5-day week gives 28 × 3 ÷ 12 = **7 days**. If the contract ends before it can be taken, the untaken days must be paid in the final pay.'] },
          { h: 'Do you get holiday in each job if you have two?', body: ['Yes. Each job has its own 5.6 weeks, worked out on the days or hours in that job. Someone working 3 days in one job and 2 in another gets 16.8 days in the first and 11.2 in the second.'] },
          { h: 'Can holiday be stopped during a probation period?', body: ['No. Holiday builds up from day one, probation or not. An employer can control when it’s taken, by refusing a request with the right notice, but can’t remove the entitlement, and anything untaken is paid if the job ends.'] },
        ],
      },
      {
        title: 'What changed in holiday law since 2024?',
        items: [
          { h: 'Leave years from 1 January 2024', body: ['The rules on carrying over leave were written into law: leave missed through sickness or family leave, or because the employer didn’t give a fair chance to take it, can be carried over. “Normal pay” for the first 4 weeks of leave was also defined: it includes commission, regular overtime and payments for length of service or qualifications.'] },
          { h: 'Leave years from 1 April 2024', body: ['Irregular-hours and part-year workers build up holiday at **12.07%** of hours worked each pay period, and employers can use rolled-up holiday pay for them. Regular-hours workers are unaffected. ([GOV.UK](' + L.rights + '))'] },
          { h: 'From 6 April 2026', body: ['Employers must keep records of annual leave and holiday pay for at least **6 years**, and may be fined if they can’t show them. ([GOV.UK](' + L.rights + '))'] },
          { h: 'From 1 October 2026', body: ['The deadline for most employment tribunal claims, including unpaid holiday pay, doubled from 3 months to **6 months** for problems that happen on or after this date. ([GOV.UK – Employment tribunals](' + L.trib + '))'] },
        ],
      },
    ],
  },

  'annual-leave-calculator': {
    extra: [
      {
        title: 'Annual leave mistakes employers make.',
        items: [
          { h: 'Letting leave lapse without warning', body: ['Staff can carry untaken statutory leave into the next year if they weren’t given a reasonable chance to take it, or weren’t told they’d lose it at the end of the leave year. A reminder of each person’s balance a couple of months before the year ends protects both sides. ([GOV.UK](' + L.rights + '))'] },
          { h: 'Refusing leave without the right notice', body: ['A refusal needs as much notice as the leave asked for, plus 1 day. Turning down a week off the day before it starts, without that notice, isn’t a valid refusal unless the contract sets different rules.'] },
          { h: 'Blackout periods that leave no time to take leave', body: ['Banning holiday in busy months is allowed if it’s clear in the policy and staff can still take all their statutory leave elsewhere in the leave year. If the bans and refusals leave too few weeks free, staff can carry the leave over.'] },
          { h: 'A “20 days plus bank holidays” contract in a year with fewer bank holidays', body: ['The number of bank holidays in a leave year changes when Easter moves. In an April–March leave year, England and Wales have **10 bank holidays in 2026/27** but only **6 in 2027/28**. A full-timer on “20 days plus bank holidays” would get just 26 days in 2027/28, 2 short of the legal 28, so the employer must add 2 days. See [bank holidays 2027](/bank-holidays-2027).'] },
        ],
      },
    ],
  },

  'pro-rata-holiday-calculator': {
    extra: [
      {
        title: 'Pro rata holiday mistakes to avoid.',
        items: [
          { h: 'Pro rating only the statutory 28 days', body: ['If full-timers get 33 days, a part-timer’s share comes from 33, not 28. On 3 days a week that’s 33 × 3 ÷ 5 = **19.8 days**, not 16.8. Giving part-timers a smaller share of company extras is less favourable treatment. ([GOV.UK – Part-time worker rights](' + L.pt + '))'] },
          { h: 'Using whole months for someone who starts mid-month', body: ['GOV.UK allows two methods for the first month. Someone on 28 days who starts on 13 January can either accrue the whole month’s twelfth (2.33, rounded up to **2.5 days**), or a share for the days left in January: 28 ÷ 12 × 19 ÷ 31 = 1.43, rounded up to **1.5 days**. Pick one method and use it for everyone. ([GOV.UK](' + L.rights + '))'] },
          { h: 'Using months for a leaver’s payout', body: ['Whole months are fine for a starter’s allowance, but they can short-change a leaver who goes mid-month. For a final payment, count the actual days worked in the leave year with the [holiday accrual calculator](/holiday-accrual-calculator).'] },
          { h: 'Forgetting that bank holidays change from year to year', body: ['If bank holidays are part of the allowance, a part-timer’s pro rata share should be based on the bank holidays in that leave year. An April–March year in England and Wales has 10 in 2026/27 and 6 in 2027/28, so the share changes too.'] },
        ],
      },
    ],
  },

  'part-time-holiday-calculator': {
    extra: [
      {
        title: 'Part-time holiday problems solved.',
        items: [
          { h: 'What if a part-timer works different days each week?', body: ['Average the pattern. Someone who works 2 days one week and 3 the next averages 2.5 days, so the minimum is 5.6 × 2.5 = **14 days**. If the hours change a lot from week to week and aren’t fixed in the contract, they may be an irregular-hours worker instead – see the [irregular hours holiday calculator](/irregular-hours-holiday-calculator).'] },
          { h: 'What if a part-timer regularly works extra hours?', body: ['Holiday is based on their normal working week. If someone contracted for 3 days has worked 4 most weeks for months, that may now be their normal pattern, and their holiday should reflect it. Regular extra hours also count towards holiday pay for the first 4 weeks of leave.'] },
          { h: 'What if bank holidays use up more than a part-timer’s allowance?', body: ['With the pro rata method, a Monday worker may have more bank holidays on their working days than their share covers. They can book the difference as leave, or swap to work another day if the employer agrees. Either way they end up with the same total as everyone else.'] },
          { h: 'How do Christmas shutdowns work for part-timers?', body: ['Shutdown days only come out of a part-timer’s allowance if they would normally have worked them. Someone who works Monday to Wednesday loses nothing for a shutdown Thursday and Friday. The employer must give notice at least twice as long as the leave it requires staff to take.'] },
        ],
      },
    ],
  },

  'holiday-pay-calculator': {
    extra: [
      {
        title: 'What to do if holiday pay is wrong.',
        items: [
          { h: 'Check the figures first', body: ['Compare your payslip with what it should be: a week’s pay for each week of leave, with regular overtime and commission included for the first 4 weeks. For variable pay, ask your employer to show the 52 paid weeks they used. From 6 April 2026 they must keep holiday pay records for 6 years, so the information should be there.'] },
          { h: 'Raise it with your employer', body: ['Most mistakes are fixed by asking payroll or your manager. If that doesn’t work, put it in writing as a formal grievance, setting out what you were paid, what you think you’re owed and how you worked it out.'] },
          { h: 'Contact Acas before a tribunal claim', body: ['Before you can make a claim to an employment tribunal, you must tell Acas. They offer free early conciliation to try to settle it. ([Acas – Early conciliation](' + L.ec + '))'] },
          { h: 'How long do you have to claim?', body: ['For problems on or after 1 October 2026, you usually have **6 months** (3 months for earlier ones). With a run of underpayments, the time usually counts from the last one. ([GOV.UK – Employment tribunals](' + L.trib + '))', 'In England, Wales and Scotland, a tribunal can only award underpaid wages – including holiday pay – going back **2 years** from the date the claim is made. ([Deduction from Wages (Limitation) Regulations 2014](' + L.limit + '))'] },
        ],
      },
    ],
  },

  'irregular-hours-holiday-calculator': {
    extra: [
      {
        title: 'Irregular hours holiday mistakes to avoid.',
        items: [
          { h: 'Rolled-up pay hidden in the hourly rate', body: ['Rolled-up holiday pay must be shown as a separate line on each payslip. Saying “£13 an hour, including holiday pay” doesn’t meet the rules and can mean the holiday pay is owed again.'] },
          { h: 'Working out 12.07% on basic pay only', body: ['Rolled-up holiday pay is 12.07% of the pay for the work done in the period, which includes regular overtime and commission – not just the basic hourly rate.'] },
          { h: 'Not letting rolled-up workers take time off', body: ['Rolling up the pay doesn’t remove the right to take the leave. Workers still build up holiday hours and must be able to take them as time off; it’s just unpaid at that point because it was paid with wages.'] },
          { h: 'Using hours booked instead of hours worked', body: ['Holiday builds up on the hours actually worked in the pay period, including overtime. A worker booked for 30 hours who worked 36 builds up 36 × 12.07% = 4.35 hours, not 3.62.'] },
        ],
      },
    ],
  },

  'holiday-accrual-calculator': {
    extra: [
      {
        title: 'Holiday accrual examples for leavers.',
        items: [
          { h: 'A part-timer leaving early in an April–March leave year', body: ['Someone working 3 days a week (16.8 days a year) leaves on 31 May 2027, having taken no holiday since 1 April. That’s 61 days of the leave year: 16.8 × 61 ÷ 365 = **2.81 days** owed.'] },
          { h: 'A leaver with more than the legal minimum', body: ['A full-timer with 33 days a year (January–December) leaves on 15 August 2027 after taking 18 days. 1 January to 15 August is 227 days: 33 × 227 ÷ 365 = 20.52 days built up, so **2.52 days** owed. Only the statutory part must be paid by law; most employers pay all of it on the same basis.'] },
          { h: 'A leaver who has taken too much holiday', body: ['Someone with 28 days a year has taken 20 days by the time they leave on 30 June 2027. 181 days of the year gives 28 × 181 ÷ 365 = 13.88 days built up, so they’ve taken **6.12 days** too many – £672.66 at £110 a day. The employer can only deduct this from final pay if the contract or a signed agreement allows it.'] },
          { h: 'What if the final holiday pay is wrong?', body: ['Ask for the working: the dates, the yearly entitlement, holiday taken and the day rate used. If it can’t be sorted out, the steps are the same as for any holiday pay problem – see [what to do if holiday pay is wrong](/holiday-pay-calculator).'] },
        ],
      },
    ],
  },

  'bank-holiday-calculator': {
    extra: [
      {
        title: 'Bank holiday problems and how to handle them.',
        items: [
          { h: 'Why does the number of bank holidays change?', body: ['Easter moves, so a leave year that doesn’t start in January can have more or fewer bank holidays. In England and Wales an April–March year has **10** in 2026/27 (two Easters) and **6** in 2027/28 (no Easter). In Scotland it’s 11 and 8, and in Northern Ireland 12 and 8. Contracts that say “plus bank holidays” give very different totals; a fixed total such as “33 days including bank holidays” avoids it. ([GOV.UK – Bank holidays](' + L.bh + '))'] },
          { h: 'Can you switch to the pro rata method?', body: ['If bank holidays are given off under the contract, changing how they work is a change to terms. Explain the reason (fairness between part-timers), consult staff and get agreement, usually from the start of a new leave year.'] },
          { h: 'What about staff who work on bank holidays?', body: ['If bank holidays are part of the allowance, someone who works one keeps the day in their allowance to take later. Extra pay for working it is only due if the contract says so.'] },
          { h: 'What about starters and leavers?', body: ['With the pro rata method, bank holidays are part of the yearly total, so starters and leavers get a share like the rest of their leave. Count any bank holidays already taken as leave taken when working out a leaver’s balance.'] },
        ],
      },
    ],
  },

  'bank-holidays-2027': {
    extra: [
      {
        title: 'Bank holidays in leave years and 2028.',
        items: [
          { h: 'Why do April–March leave years have so few bank holidays in 2027/28?', body: ['Easter 2027 is in March and Easter 2028 is in mid-April, so a leave year running 1 April 2027 to 31 March 2028 contains no Easter at all. In England and Wales it has only **6 bank holidays**: 3 May, 31 May, 30 August, 27 and 28 December 2027 and 3 January 2028. The year before has **10**.', 'A full-timer on “20 days plus bank holidays” would get just 26 days in 2027/28 – below the legal 28 – so the employer must add 2 days.'] },
          { h: 'What are the bank holidays in 2028?', body: ['In England and Wales:', '- Monday 3 January – New Year’s Day (substitute day)', '- Friday 14 April – Good Friday', '- Monday 17 April – Easter Monday', '- Monday 1 May – Early May bank holiday', '- Monday 29 May – Spring bank holiday', '- Monday 28 August – Summer bank holiday', '- Monday 25 December – Christmas Day', '- Tuesday 26 December – Boxing Day', 'That leaves **252 working days** in 2028 (251 in Scotland, 250 in Northern Ireland). ([GOV.UK](' + L.bh + '))'] },
        ],
      },
    ],
  },

  'toil-calculator': {
    extra: [
      {
        title: 'TOIL problems to watch for.',
        items: [
          { h: 'Balances that keep growing', body: ['A large TOIL balance usually means someone is regularly working long hours. Check it against the 48-hour average and rest rules, and set a cap and a deadline for taking it so it doesn’t turn into a payout or a dispute later.'] },
          { h: 'Negative TOIL when someone leaves', body: ['If someone has taken time off before working the extra hours, the employer can only take it back from final pay if the contract or a signed agreement allows the deduction.'] },
          { h: 'TOIL instead of bank holiday pay', body: ['If staff work a bank holiday and the policy gives a day in lieu, record it as TOIL with a date to take it by. Whether they get it at all depends on the contract – there’s no legal right to a day off in lieu.'] },
          { h: 'No records', body: ['Record the date, hours earned, who approved them and when TOIL is taken. The same records show the hours worked for working time and minimum wage checks.'] },
        ],
      },
    ],
  },
};
