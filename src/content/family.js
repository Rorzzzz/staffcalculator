// Page content: Sick & family. Figures come from data/rates.js via {{tokens}} where they can change each April.
export default {
  'ssp-calculator': {
    lead: 'From 6 April 2026, SSP is paid from the first full day off sick at £123.25 a week or 80% of average weekly earnings, whichever is lower, for up to 28 weeks.',
    formula: { expr: 'lower of £123.25 or 80% of AWE ÷ qualifying days × days off sick', note: 'Qualifying days are the days someone normally works. Paid for up to 28 weeks.' },
    example: { text: 'Ali works Monday to Friday and earns £500 a week. 80% of £500 is £400, so the £123.25 rate applies. That’s £24.65 a day; 7 working days off = £172.55.', value: '£172.55', unit: 'for 7 days' },
    rulesTitle: 'Statutory sick pay rules.',
    sections: [
      { h: 'Who qualifies', body: ['To get SSP someone must be classed as an employee, have done some work for the employer and have been ill for at least one full working day. From 6 April 2026 there’s no waiting period and no lower earnings limit – low earners get 80% of their earnings instead. ([GOV.UK – Eligibility](https://www.gov.uk/statutory-sick-pay/eligibility))'] },
      { h: 'Qualifying days and the daily rate', body: ['SSP is paid for the days someone normally works (“qualifying days”). Divide the weekly rate by the number of qualifying days in the week to get the daily rate. A day doesn’t count if they worked a minute or more before going home sick. ([GOV.UK – Employer guide](https://www.gov.uk/employers-sick-pay/entitlement))'] },
      { h: 'Average weekly earnings', body: ['Earnings are usually averaged over an 8-week period. Employees who have been paid for less than 8 weeks still qualify. Use the [average weekly earnings calculator](/average-weekly-earnings-calculator).'] },
      { h: 'Linked spells and the 28-week limit', body: ['Spells of sickness that each last more than one full working day and are 8 weeks or less apart are “linked” and count towards the same 28 weeks. SSP isn’t paid if a continuous series of linked spells lasts more than 3 years.'] },
      { h: 'Fit notes', body: ['Employees must give a fit note if they’re off for more than 7 days in a row, including non-working days. GPs, hospital doctors, registered nurses, occupational therapists, pharmacists and physiotherapists can issue them.'] },
    ],
    faqs: [
      { q: 'How much is SSP in 2026/27?', a: '£123.25 a week or 80% of average weekly earnings, whichever is lower, from 6 April 2026. ([GOV.UK](https://www.gov.uk/statutory-sick-pay/what-youll-get))' },
      { q: 'How much is SSP per month?', a: 'SSP is paid for each qualifying day, so a month’s SSP depends on how many working days fall in it. At the full rate, someone who works Monday to Friday gets £24.65 a day: £517.65 for a month with 21 working days, £542.30 for one with 22. Averaged over a year, it’s about £534 a month (£123.25 × 52 ÷ 12).' },
      { q: 'Is SSP paid from the first day?', a: 'Yes. From 6 April 2026 SSP is paid from the first full day of sickness – the 3 waiting days have gone.' },
      { q: 'How do you calculate SSP for part-time workers?', a: 'Use their qualifying days. Someone who works 3 days a week gets the weekly rate ÷ 3 for each of those days they’re off sick.' },
      { q: 'Can employers pay more than SSP?', a: 'Yes. Company (contractual or occupational) sick pay can be more generous, but never less than SSP.' },
      { q: 'Does holiday build up while on SSP?', a: 'Yes. Statutory annual leave builds up while an employee is off sick, however long they’re off.' },
    ],
  },

  'bradford-factor-calculator': {
    lead: 'The Bradford factor gives more weight to frequent short absences than to one long one, because they’re usually more disruptive. It isn’t set by law – each employer chooses its own trigger points.',
    formula: { expr: 'S × S × D', note: 'S = number of separate spells of absence. D = total days absent. Usually measured over a rolling 52 weeks.' },
    example: { text: 'Kim had 4 separate absences totalling 6 days in the last year: 4 × 4 × 6 = 96. Lee had one 10-day absence: 1 × 1 × 10 = 10.', value: '96', unit: 'Bradford score' },
    rulesTitle: 'Using the Bradford factor fairly.',
    sections: [
      { h: 'It’s a prompt, not a verdict', body: ['A score should start a conversation, not decide an outcome. Look at the reasons behind absences before taking action.'] },
      { h: 'Disability, pregnancy and family leave', body: ['Leave out absences linked to disability (or consider reasonable adjustments), pregnancy-related sickness, maternity and other family leave. Counting them can be discrimination under the Equality Act 2010.'] },
      { h: 'Be consistent and open', body: ['Put the method and trigger points in your absence policy, tell staff about them, and apply them the same way to everyone. Use a rolling 52-week window.'] },
      { h: 'Example trigger points', body: ['There are no official bands. Many employers use something like:', '- 51+: informal review', '- 125+: first formal stage', '- 400+: second formal stage', '- 650+: final stage'] },
    ],
    faqs: [
      { q: 'What is a good Bradford factor score?', a: 'Lower is better. Under about 50 is below most employers’ first trigger point, but each employer sets its own levels.' },
      { q: 'Is the Bradford factor legal in the UK?', a: 'Yes, if used fairly and consistently and with care around disability, pregnancy and family-related absence.' },
      { q: 'What counts as a spell of absence?', a: 'Each separate period of absence, however long. Three days off in a row is one spell; three single days in different weeks are three spells.' },
      { q: 'How long does a Bradford score last?', a: 'Most employers use a rolling 52 weeks, so old absences drop out after a year.' },
    ],
  },

  'maternity-pay-calculator': {
    lead: 'Statutory Maternity Pay (SMP) is paid for up to 39 weeks: 90% of average weekly earnings for the first 6 weeks, then £194.32 or 90% (whichever is lower) for 33 weeks.',
    formula: { expr: '6 × 90% of AWE + 33 × (lower of £194.32 or 90% of AWE)', note: '90% is rounded up to the next penny. Tax and National Insurance are deducted.' },
    example: { text: 'GOV.UK’s example: Sara earns £300 a week. She gets £270 (90%) for 6 weeks, then £194.32 a week for 33 weeks. 6 × £270 + 33 × £194.32 = £8,032.56.', value: '£8,032.56', unit: 'over 39 weeks' },
    rulesTitle: 'Statutory Maternity Pay rules.',
    sections: [
      { h: 'Who qualifies for SMP', body: ['- Earn on average at least £129 a week (before tax) in the 8-week relevant period.', '- Have worked for the employer continuously for at least 26 weeks continuing into the “qualifying week” – the 15th week before the expected week of childbirth.', '- Give the correct notice and proof of pregnancy (usually a MATB1 certificate).', 'The threshold is £129 in 2026/27, rising to £133 from April 2027 (proposed). ([GOV.UK – Eligibility](https://www.gov.uk/maternity-pay-leave/eligibility))'] },
      { h: 'When SMP starts', body: ['SMP usually starts when maternity leave starts. It starts automatically if the employee is off with a pregnancy-related illness in the 4 weeks before the week the baby is due. See the [maternity leave calculator](/maternity-leave-calculator) for the dates.'] },
      { h: 'Rates change each April', body: ['The £194.32 rate applies from 5 April 2026. The proposed rate for 2027/28 is **£201.11**, starting on Sunday 4 April 2027, and the calculator uses it automatically for any pay weeks that start on or after that date. ([GOV.UK – Proposed rates 2027 to 2028](https://www.gov.uk/government/publications/benefit-and-pension-rates-2027-to-2028/proposed-benefit-and-pension-rates-2027-to-2028))'] },
      { h: 'Employers: reclaiming SMP', body: ['Employers can usually reclaim 92% of SMP, or 109% if they qualify for Small Employers’ Relief. ([GOV.UK – Employer guide](https://www.gov.uk/employers-maternity-pay-leave/entitlement))'] },
    ],
    faqs: [
      { q: 'How much is maternity pay in 2026/27?', a: '90% of average weekly earnings for 6 weeks, then £194.32 a week or 90% of earnings, whichever is lower, for 33 weeks.' },
      { q: 'Is maternity pay taxed?', a: 'Yes. SMP is paid like wages, with tax and National Insurance deducted.' },
      { q: 'What if I don’t qualify for SMP?', a: 'Your employer must give you form SMP1 explaining why. You may be able to get [Maternity Allowance](/maternity-allowance-calculator) instead.' },
      { q: 'What happens to SMP if I go back to work early?', a: 'SMP stops when you return. You may be able to convert unused weeks into [Shared Parental Pay](/shared-parental-leave-calculator) for your partner.' },
    ],
  },

  'maternity-leave-calculator': {
    lead: 'Statutory Maternity Leave is 52 weeks: 26 weeks of Ordinary Maternity Leave and 26 weeks of Additional Maternity Leave. The key dates all count from the expected week of childbirth.',
    formula: { expr: 'expected week of childbirth − 15 weeks = qualifying week', note: 'The expected week of childbirth starts on the Sunday on or before the due date. Earliest leave start: 11 weeks before it.' },
    example: { text: 'Due date Wednesday 16 June 2027. The expected week of childbirth starts Sunday 13 June. The qualifying week starts 15 weeks earlier, on 28 February. The earliest leave can start is Sunday 28 March 2027.', value: '28 Mar', unit: '2027 earliest start' },
    rulesTitle: 'Maternity leave rules.',
    sections: [
      { h: 'Starting maternity leave', body: ['The earliest leave can start is 11 weeks before the expected week of childbirth. Leave starts the day after the birth if the baby comes early, or automatically if the employee is off with a pregnancy-related illness in the 4 weeks before the week the baby is due. ([GOV.UK – Maternity leave](https://www.gov.uk/maternity-pay-leave/leave))'] },
      { h: 'Notice', body: ['Employees must tell their employer by the end of the qualifying week (15 weeks before the expected week of childbirth) that they’re pregnant, the due date and when they want leave to start. They must give at least 8 weeks’ notice to change the return date.'] },
      { h: 'Compulsory leave', body: ['Employees must take at least 2 weeks’ leave after the birth (4 weeks if they work in a factory).'] },
      { h: 'Rights during leave', body: ['Employment rights – including holiday building up – are protected during maternity leave. Statutory Maternity Leave applies from day one of employment; pay has extra conditions. See the [maternity pay calculator](/maternity-pay-calculator).'] },
    ],
    faqs: [
      { q: 'What is the qualifying week for maternity?', a: 'The 15th week before the expected week of childbirth. It’s used to check eligibility for SMP and is the deadline for telling your employer.' },
      { q: 'How early can I start maternity leave?', a: 'From the start of the 11th week before the expected week of childbirth.' },
      { q: 'Do I have to take 52 weeks?', a: 'No. You must take at least 2 weeks after the birth (4 in a factory). You can come back earlier with 8 weeks’ notice.' },
      { q: 'When does ordinary maternity leave end?', a: '26 weeks after it starts. Additional maternity leave then runs for another 26 weeks.' },
    ],
  },

  'paternity-leave-calculator': {
    lead: 'Eligible employees can take 1 or 2 weeks’ paternity leave. A week is the number of days they normally work. Statutory Paternity Pay is £194.32 a week or 90% of average weekly earnings, whichever is lower.',
    formula: { expr: 'weeks × lower of £194.32 or 90% of AWE', note: 'Leave: 1 or 2 weeks, taken together or as separate weeks, ending within 52 weeks of the birth.' },
    example: { text: 'Tom works 4 days a week, earns £400 a week and takes 2 weeks. 90% of £400 is £360, so he gets £194.32 a week: £388.64 in total, and 8 working days off.', value: '£388.64', unit: 'for 2 weeks' },
    rulesTitle: 'Paternity leave and pay rules.',
    sections: [
      { h: 'Paternity leave', body: ['Up to 2 weeks, taken together or as separate one-week blocks. A week of leave is the days you normally work – 2 days if you work Mondays and Tuesdays. It can’t start before the birth and must end within 52 weeks of it. Eligible from the first day of employment. ([GOV.UK – Leave](https://www.gov.uk/paternity-pay-leave/leave))'] },
      { h: 'Paternity pay', body: ['To get SPP you must earn on average at least £129 a week, be employed up to the birth, and have worked for the employer for at least 26 weeks up to any day in the qualifying week (the 15th week before the baby is due). ([GOV.UK – Eligibility](https://www.gov.uk/paternity-pay-leave/eligibility))'] },
      { h: 'Notice', body: ['Tell your employer the due date at least 15 weeks before the baby is due. Give 28 days’ notice to change the leave start date. You can give a general time, such as the day of the birth.'] },
    ],
    faqs: [
      { q: 'How much is paternity pay in 2026/27?', a: '£194.32 a week or 90% of average weekly earnings, whichever is lower.' },
      { q: 'How many days is paternity leave if I work part-time?', a: 'A week of leave is your normal working week. If you work 3 days, 2 weeks of paternity leave is 6 working days.' },
      { q: 'Can I take paternity leave after shared parental leave?', a: 'Yes. Paternity leave and Shared Parental Leave can be taken in any order.' },
      { q: 'Do I get more for twins?', a: 'No. You get the same amount of leave however many children are born.' },
    ],
  },

  'shared-parental-leave-calculator': {
    lead: 'Parents can share up to 50 weeks of leave and 37 weeks of pay. What’s left depends on how much maternity or adoption leave and pay has been used.',
    formula: { expr: '52 − maternity leave weeks = SPL · 39 − maternity pay weeks = ShPP', note: 'ShPP is £194.32 a week or 90% of average weekly earnings, whichever is lower. The mother must take at least 2 weeks’ maternity leave.' },
    example: { text: 'GOV.UK’s example: a mother takes 22 weeks of maternity leave and pay. That leaves 30 weeks of Shared Parental Leave and 17 weeks of Shared Parental Pay to share.', value: '30', unit: 'weeks SPL, 17 paid' },
    rulesTitle: 'Shared parental leave rules.',
    sections: [
      { h: 'How it works', body: ['The mother (or main adopter) ends maternity or adoption leave early and the rest becomes Shared Parental Leave. Leave and pay must be used in the first year after the birth or placement. ([GOV.UK – SPL](https://www.gov.uk/shared-parental-leave-and-pay))'] },
      { h: 'Blocks of leave', body: ['SPL can be taken in one go or in blocks separated by work. Parents can be off together or take turns.'] },
      { h: 'Pay', body: ['ShPP is paid at £194.32 a week or 90% of average weekly earnings, whichever is lower – the same as SMP except there’s no 6 weeks at 90% with no cap. ([GOV.UK – What you’ll get](https://www.gov.uk/shared-parental-leave-and-pay/what-youll-get))'] },
    ],
    faqs: [
      { q: 'How many weeks of shared parental leave can we get?', a: 'Up to 50 weeks of leave and 37 weeks of pay between you, depending on how much maternity or adoption leave has been taken.' },
      { q: 'How much is shared parental pay?', a: '£194.32 a week or 90% of average weekly earnings, whichever is lower, in 2026/27.' },
      { q: 'Can both parents be off at the same time?', a: 'Yes. You can take SPL together or stagger it.' },
      { q: 'Does the mother have to take maternity leave first?', a: 'Yes – at least 2 weeks of compulsory maternity leave after the birth (4 if she works in a factory).' },
    ],
  },

  'adoption-pay-calculator': {
    lead: 'Statutory Adoption Pay (SAP) works like maternity pay: 90% of average weekly earnings for 6 weeks, then £194.32 or 90% (whichever is lower) for 33 weeks.',
    formula: { expr: '6 × 90% of AWE + 33 × (lower of £194.32 or 90% of AWE)', note: 'Adoption leave is 52 weeks and can start up to 14 days before the child starts living with you (UK adoptions).' },
    example: { text: 'Dev earns £600 a week. 90% is £540 for 6 weeks (£3,240), then £194.32 for 33 weeks (£6,412.56). Total £9,652.56.', value: '£9,652.56', unit: 'over 39 weeks' },
    rulesTitle: 'Adoption leave and pay rules.',
    sections: [
      { h: 'Adoption leave', body: ['52 weeks: 26 weeks of Ordinary Adoption Leave and 26 weeks of Additional Adoption Leave. Only one person in a couple can take adoption leave – the other may get paternity leave. ([GOV.UK – Leave](https://www.gov.uk/adoption-pay-leave/leave))'] },
      { h: 'When it can start', body: ['- UK adoptions: up to 14 days before the child starts living with you.', '- Overseas adoptions: when the child arrives in the UK or within 28 days.', '- Surrogacy: the day of the birth or the day after.'] },
      { h: 'Pay', body: ['SAP starts when adoption leave starts and is paid for up to 39 weeks. ([GOV.UK – Pay](https://www.gov.uk/adoption-pay-leave/pay))'] },
    ],
    faqs: [
      { q: 'How much is adoption pay?', a: '90% of average weekly earnings for 6 weeks, then £194.32 or 90% (whichever is lower) for 33 weeks.' },
      { q: 'Can I get paid time off for adoption appointments?', a: 'If you get adoption leave, you can get paid time off for 5 adoption appointments after being matched with a child.' },
      { q: 'Can adoption leave be shared?', a: 'Yes. You can end adoption leave early and share the rest as [Shared Parental Leave](/shared-parental-leave-calculator).' },
      { q: 'How much notice do I need to give to return early?', a: 'At least 8 weeks’ notice to change your return-to-work date.' },
    ],
  },

  'maternity-allowance-calculator': {
    lead: 'Maternity Allowance is paid by the government (not your employer) if you can’t get Statutory Maternity Pay – for example if you’re self-employed or recently changed jobs.',
    formula: { expr: 'lower of £194.32 or 90% of AWE × 39 weeks', note: 'Self-employed: (weeks of Class 2 paid, up to 13 × £194.32 + the rest × £27) ÷ 13. Working unpaid in a partner’s business: £27 a week for 14 weeks.' },
    example: { text: 'Emma earned £180 a week but changed jobs too recently for SMP. 90% of £180 is £162, less than £194.32, so she gets £162 a week for 39 weeks: £6,318.', value: '£162', unit: 'a week' },
    rulesTitle: 'Maternity Allowance rules.',
    sections: [
      { h: 'Who can get it', body: ['You can get Maternity Allowance for up to 39 weeks if you’ve been employed or registered self-employed for at least 26 weeks in the 66 weeks before your baby is due. If employed, you must have earned at least £30 a week in at least 13 of those weeks. ([GOV.UK – Eligibility](https://www.gov.uk/maternity-allowance/eligibility))'] },
      { h: 'Self-employed', body: ['You get between £27 and £194.32 a week depending on your Class 2 National Insurance contributions in the 66 weeks before the baby is due. For the maximum you need to have been registered with HMRC for 26 weeks and paid Class 2 contributions for at least 13 weeks. You can top up contributions after you apply (Class 2 is £3.65 a week). ([GOV.UK – What you’ll get](https://www.gov.uk/maternity-allowance/what-youll-get))', 'With fewer than 13 weeks paid, DWP’s guidance says each week you paid counts towards the full rate and each week you didn’t counts as £30 of earnings (which gives £27). The 13 weeks are averaged: for example, 6 weeks paid gives (6 × £194.32 + 7 × £27) ÷ 13 = **£104.22 a week**. HMRC confirms your contributions after you apply, so you may be paid £27 at first and then backdated. ([DWP Decision Makers’ Guide, ch. 62](https://assets.publishing.service.gov.uk/media/6915b60ebc34c86ce4e6e71b/dmg-ch-62.pdf))'] },
      { h: 'Unpaid work for a partner’s business', body: ['You may get £27 a week for up to 14 weeks if you did unpaid work for your spouse or civil partner’s business.'] },
    ],
    faqs: [
      { q: 'How much is Maternity Allowance?', a: '£194.32 a week or 90% of average weekly earnings, whichever is less, for up to 39 weeks if you’re employed or recently stopped working.' },
      { q: 'Is Maternity Allowance taxed?', a: 'No, Maternity Allowance isn’t taxable. It can affect other benefits – Universal Credit is reduced by the same amount.' },
      { q: 'Can I get Maternity Allowance and SMP?', a: 'No. Maternity Allowance is for people who can’t get SMP.' },
      { q: 'How is it paid?', a: 'Every 2 or 4 weeks, straight into your bank account.' },
    ],
  },
};
