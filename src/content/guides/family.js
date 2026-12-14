// Extra page content (owner request 14 Dec 2026): search-style headings, one-line answers,
// situation guides and more FAQs. Merged over src/content/family.js. Example figures are
// worked out with src/lib/calc (family.js, sick.js) at 2026/27 rates.
const SMP_ELIG = 'https://www.gov.uk/maternity-pay-leave/eligibility';

export default {
  'ssp-calculator': {
    howTitle: 'How to calculate statutory sick pay (SSP).',
    rulesTitle: 'Statutory sick pay rules in the UK.',
    faqTitle: 'SSP FAQs.',
    answer: 'SSP is £123.25 a week or 80% of average weekly earnings, whichever is lower, paid from the first full day off sick for up to 28 weeks (from 6 April 2026).',
    guideTitle: 'SSP in common situations.',
    guide: [
      { h: 'How do you work out SSP, step by step?', body: ['- **Step 1:** work out average weekly earnings (AWE), usually over the 8 weeks before the sickness – the [average weekly earnings calculator](/average-weekly-earnings-calculator) does this.', '- **Step 2:** the weekly rate is the lower of £123.25 or 80% of AWE.', '- **Step 3:** divide by the number of qualifying days (days they normally work) in the week to get the daily rate.', '- **Step 4:** multiply by the qualifying days they were off sick, up to 28 weeks in total.'] },
      { h: 'How much SSP do low earners get?', body: ['Since 6 April 2026 there’s no lower earnings limit for SSP. Someone earning £100 a week gets 80% of that – **£80 a week**, or £16 a day on a 5-day week – instead of nothing. Anyone earning about £154 a week or more gets the full £123.25. ([GOV.UK – SSP eligibility](https://www.gov.uk/statutory-sick-pay/eligibility))'] },
      { h: 'How much SSP does a part-time worker get?', body: ['Use their own working days. Someone who works 3 days a week and earns £300 gets the £123.25 rate (80% would be £240), which is **£41.08 a day** for each of their 3 working days they’re off sick. A full week off is £123.25.'] },
      { h: 'When do you need a fit note for SSP?', body: ['For the first 7 days in a row (including non-working days), employees can self-certify – employers usually use their own form or the HMRC SC2 form. After 7 days they need a fit note from a GP, hospital doctor or another approved healthcare professional.'] },
      { h: 'What happens when SSP ends?', body: ['SSP stops after 28 weeks, or earlier if the employee returns to work or their employment ends. If it’s ending or they don’t qualify, the employer must give them form SSP1 so they can claim benefits such as Universal Credit or Employment and Support Allowance. ([GOV.UK – Employer guide](https://www.gov.uk/employers-sick-pay))'] },
      { h: 'Can you get SSP from more than one job?', body: ['Each employer looks at the employee’s earnings in that job. Someone with two jobs can get SSP from both employers if they qualify in each.'] },
      { h: 'Can employers reclaim SSP?', body: ['No. The scheme that let small employers reclaim SSP ended in April 2014 (apart from a temporary COVID-19 scheme that has closed). Employers pay SSP like wages, through payroll, with tax and National Insurance deducted.'] },
    ],
    faqs: [
      { q: 'Do I get SSP if I earn less than £129 a week?', a: 'Yes, from 6 April 2026. Low earners get 80% of their average weekly earnings instead of £123.25.' },
      { q: 'Can I get SSP on a zero-hours contract?', a: 'Yes, if you’re an employee and have done some work for the employer. Your qualifying days are the days you were due to work.' },
      { q: 'Is SSP taxed?', a: 'Yes. SSP is paid through payroll like wages, so tax and National Insurance are deducted.' },
    ],
  },

  'bradford-factor-calculator': {
    howTitle: 'How to calculate a Bradford factor score.',
    rulesTitle: 'Using the Bradford factor fairly.',
    faqTitle: 'Bradford factor FAQs.',
    answer: 'The Bradford factor is S × S × D: the number of separate absences squared, times the total days off. Four 1-day absences score 64; one 4-day absence scores 4.',
    guideTitle: 'Bradford factor examples and alternatives.',
    guide: [
      { h: 'How do different absence patterns score?', body: ['The same number of days off can score very differently:', '- 1 absence of 10 days: 1 × 1 × 10 = **10**', '- 2 absences of 5 days: 2 × 2 × 10 = **40**', '- 5 absences of 2 days: 5 × 5 × 10 = **250**', '- 10 absences of 1 day: 10 × 10 × 10 = **1,000**', 'That’s the point of the formula: frequent short absences are usually harder to plan around than one long one.'] },
      { h: 'How should you set trigger points?', body: ['Pick levels that suit your business, write them in your absence policy and tell staff before you use them. Use a rolling 52-week window so old absences drop out. Treat each trigger as a prompt for a return-to-work or welfare conversation, not an automatic warning.'] },
      { h: 'Which absences should you leave out?', body: ['- Disability-related absence (and consider reasonable adjustments, such as a higher trigger point).', '- Pregnancy-related sickness and maternity, paternity, adoption and shared parental leave.', '- Time off for dependants and other statutory leave.', '- Holiday and authorised unpaid leave.', 'Counting protected absences can lead to discrimination claims under the Equality Act 2010.'] },
      { h: 'How should absence records be stored?', body: ['Sickness records are health data, a special category under UK GDPR. Keep them secure, only share scores with the people who need them, and don’t keep them for longer than your policy says.'] },
      { h: 'What are the alternatives to the Bradford factor?', body: ['Some employers prefer a simple trigger (for example 3 absences or 8 days in 12 months), or the “lost time rate” – days lost ÷ days available × 100. Return-to-work interviews after every absence often do more than any score.'] },
    ],
    faqs: [
      { q: 'Does a half day off count?', a: 'Yes. A half day is a spell of absence and adds 0.5 to the total days.' },
      { q: 'Should holiday or medical appointments count?', a: 'Holiday shouldn’t. Pre-arranged medical appointments usually aren’t counted either – check your absence policy.' },
      { q: 'What Bradford factor score leads to dismissal?', a: 'There’s no set score. A dismissal for absence must follow a fair process, with warnings, a chance to improve and a look at the reasons – not just a number.' },
    ],
  },

  'maternity-pay-calculator': {
    howTitle: 'How to calculate maternity pay (SMP).',
    rulesTitle: 'Statutory Maternity Pay rules in the UK.',
    faqTitle: 'Maternity pay FAQs.',
    answer: 'SMP is 90% of average weekly earnings for the first 6 weeks, then £194.32 or 90% (whichever is lower) for the next 33 weeks – £8,032.56 in total on £300 a week.',
    guideTitle: 'Maternity pay examples.',
    guide: [
      { h: 'How much maternity pay will I get on my salary?', body: ['- **£200 a week:** 6 weeks at £180, then 33 weeks at £180 (90% is lower than £194.32). Total **£7,020**.', '- **£300 a week:** 6 weeks at £270, then 33 weeks at £194.32. Total **£8,032.56** (GOV.UK’s example).', '- **£1,000 a week:** 6 weeks at £900, then 33 weeks at £194.32. Total **£11,812.56**.', 'Anyone earning less than £129 a week on average doesn’t qualify for SMP but may get [Maternity Allowance](/maternity-allowance-calculator).'] },
      { h: 'How are average weekly earnings worked out for SMP?', body: ['Take the gross pay from the paydays in the “relevant period” – at least 8 weeks ending with the last payday on or before the Saturday of the qualifying week (the 15th week before the baby is due) – and divide by the number of weeks. For monthly pay, average the months, × 12 ÷ 52. Use the [average weekly earnings calculator](/average-weekly-earnings-calculator).'] },
      { h: 'Does a pay rise increase maternity pay?', body: ['If a pay rise is backdated into the relevant period, or takes effect any time from the start of the relevant period to the end of maternity leave, SMP must be recalculated and any extra paid. That can increase the first 6 weeks at 90%.'] },
      { h: 'Can you work during maternity leave without losing SMP?', body: ['Employees can work up to 10 “keeping in touch” (KIT) days during maternity leave without ending their leave or losing SMP for that week. KIT days are optional for both sides; pay for them should be agreed.'] },
      { h: 'Do employers have to pay more than SMP?', body: ['Many employers pay more than SMP – for example full pay for the first few months. Contractual schemes often require you to return to work for a set time or repay part of the enhanced pay. SMP itself never has to be repaid.'] },
      { h: 'Do you still get SMP if you leave your job?', body: ['If you meet the conditions at the qualifying week, you can still get SMP even if your job ends after that – for example through redundancy. The employer that employed you in the qualifying week pays it. ([GOV.UK – Eligibility](' + SMP_ELIG + '))'] },
    ],
    faqs: [
      { q: 'When is SMP paid?', a: 'On your normal paydays, weekly or monthly, with tax and National Insurance deducted.' },
      { q: 'Can I get SMP on a fixed-term or zero-hours contract?', a: 'Yes, if you’re an employee and meet the service and earnings conditions in the qualifying week.' },
      { q: 'Does SMP count towards my pension?', a: 'Employer pension contributions continue during paid maternity leave based on your normal pay; your own contributions are based on what you’re actually paid. Check your scheme rules.' },
    ],
  },

  'maternity-leave-calculator': {
    howTitle: 'How to calculate maternity leave dates.',
    rulesTitle: 'Maternity leave rules in the UK.',
    faqTitle: 'Maternity leave FAQs.',
    answer: 'Maternity leave lasts up to 52 weeks and can start from 11 weeks before the week the baby is due. You must tell your employer by the end of the 15th week before.',
    guideTitle: 'Maternity leave dates worked through.',
    guide: [
      { h: 'What are the maternity leave dates for a due date of 16 June 2027?', body: ['- **Expected week of childbirth:** starts Sunday 13 June 2027.', '- **Qualifying week:** 28 February to 6 March 2027 – tell your employer by the end of it.', '- **Earliest leave start:** Sunday 28 March 2027.', '- **Leave starts automatically** if you’re off with a pregnancy-related illness from Sunday 16 May 2027.', '- **Starting on 28 March:** ordinary leave ends 25 September 2027, SMP ends 25 December 2027 and leave ends 25 March 2028, with a return on Sunday 26 March 2028 (in practice, your next working day).'] },
      { h: 'Can you go back to the same job after maternity leave?', body: ['After ordinary maternity leave (the first 26 weeks) you can return to the same job. After additional maternity leave you can return to the same job, or a suitable alternative on the same terms if that’s not reasonably practicable. ([GOV.UK – Maternity leave](https://www.gov.uk/maternity-pay-leave/leave))'] },
      { h: 'Does holiday build up during maternity leave?', body: ['Holiday keeps building up for the whole of maternity leave, including bank holidays if the contract gives them. Many people take it before or after their leave; leave that can’t be taken in the leave year can be carried over.'] },
      { h: 'When does maternity leave start if the baby comes early?', body: ['Leave starts the day after the birth if the baby arrives before your planned start date. Tell your employer the date of birth as soon as you can. For babies who need neonatal care, extra Neonatal Care Leave may be available from April 2025.'] },
      { h: 'Can you be made redundant on maternity leave?', body: ['From 6 April 2024, employees who are pregnant, on maternity leave or have returned within 18 months of the birth must be offered a suitable alternative vacancy, if one exists, before being made redundant.'] },
    ],
    faqs: [
      { q: 'Can I change my maternity leave start date?', a: 'Yes, with at least 28 days’ notice before the new date (or the old one, if earlier), unless that’s not reasonably practicable.' },
      { q: 'Do I build up holiday on maternity leave?', a: 'Yes, for the whole 52 weeks.' },
      { q: 'Can I work during maternity leave?', a: 'You can work up to 10 keeping in touch days without ending your leave or losing SMP.' },
    ],
  },

  'paternity-leave-calculator': {
    howTitle: 'How to calculate paternity leave and pay.',
    rulesTitle: 'Paternity leave rules in the UK.',
    faqTitle: 'Paternity leave FAQs.',
    answer: 'Paternity leave is 1 or 2 weeks, taken together or as two separate weeks, ending within 52 weeks of the birth. Statutory Paternity Pay is £194.32 a week or 90% of earnings, whichever is lower.',
    guideTitle: 'Paternity leave in practice.',
    guide: [
      { h: 'Who can take paternity leave?', body: ['The baby’s biological father, the mother’s husband, civil partner or partner, an adopter’s partner, or an intended parent in a surrogacy arrangement – as long as they’ll be responsible for bringing up the child. ([GOV.UK – Eligibility](https://www.gov.uk/paternity-pay-leave/eligibility))'] },
      { h: 'How much paternity pay will I get?', body: ['- **£150 a week:** 90% is £135, lower than £194.32, so 2 weeks pays **£270**.', '- **£400 a week:** 90% is £360, so the £194.32 rate applies – **£388.64** for 2 weeks.', 'SPP is taxed like wages. Earn less than £129 a week on average and you won’t get SPP, though you can still take the leave.'] },
      { h: 'Can paternity leave be taken in separate weeks?', body: ['Since April 2024 you can take the 2 weeks together or as two separate weeks, at any time in the first 52 weeks after the birth. Give 28 days’ notice before each week of leave.'] },
      { h: 'Can you take paternity leave and shared parental leave?', body: ['You can take paternity leave before, after or between blocks of [Shared Parental Leave](/shared-parental-leave-calculator). Using SPL doesn’t reduce your paternity leave.'] },
      { h: 'What if you don’t qualify for paternity pay?', body: ['Your employer must give you form SPP1 explaining why. You may still have the right to the leave itself, unpaid, and you may get some help from Universal Credit.'] },
    ],
    faqs: [
      { q: 'Can I take paternity leave before the baby is born?', a: 'No. It can’t start before the birth. It must end within 52 weeks of the birth.' },
      { q: 'Is paternity pay taxed?', a: 'Yes, SPP is paid through payroll with tax and National Insurance deducted.' },
      { q: 'Does my employer have to pay more than SPP?', a: 'Only if your contract says so. Many employers pay full pay for some or all of paternity leave.' },
    ],
  },

  'shared-parental-leave-calculator': {
    howTitle: 'How to calculate shared parental leave.',
    rulesTitle: 'Shared parental leave rules in the UK.',
    faqTitle: 'Shared parental leave FAQs.',
    answer: 'Shared Parental Leave is 52 weeks minus the maternity or adoption leave already used, and Shared Parental Pay is 39 weeks minus the weeks of pay used – up to 50 weeks of leave and 37 of pay to share.',
    guideTitle: 'Shared parental leave worked through.',
    guide: [
      { h: 'How many weeks of shared parental leave are left?', body: ['- **Maternity leave and pay used: 14 weeks.** 52 − 14 = **38 weeks** of SPL and 39 − 14 = **25 weeks** of ShPP to share.', '- **Maternity leave and pay used: 22 weeks.** **30 weeks** of SPL and **17 weeks** of ShPP (GOV.UK’s example).', '- **Only the compulsory 2 weeks used.** The maximum: **50 weeks** of SPL and **37 weeks** of ShPP.'] },
      { h: 'Who is eligible for shared parental leave?', body: ['The parent taking SPL must be an employee who has worked for their employer for at least 26 weeks by the end of the 15th week before the due date and is still employed. The other parent must have worked for at least 26 of the 66 weeks before the due date, and earned at least £390 in total across any 13 of those weeks – they can be employed, self-employed or an agency worker. ([GOV.UK – Eligibility](https://www.gov.uk/shared-parental-leave-and-pay/eligibility))'] },
      { h: 'How do you book shared parental leave?', body: ['Give at least 8 weeks’ notice for each block of leave. Each parent can give up to 3 notices. An employer must agree to a single continuous block, but can refuse a block split into separate periods – then you can take it as one block or withdraw the request.'] },
      { h: 'Can you work during shared parental leave?', body: ['Each parent can work up to 20 “shared parental leave in touch” (SPLIT) days without ending their leave. These are on top of the 10 KIT days available during maternity or adoption leave.'] },
      { h: 'Is shared parental pay worth it?', body: ['ShPP is £194.32 a week or 90% of earnings, whichever is lower, with no 6 weeks at 90%. Couples often compare it with SMP, paternity pay and any enhanced company pay before deciding who takes what. Our calculator shows the totals.'] },
    ],
    faqs: [
      { q: 'Can I take shared parental leave if I’m self-employed?', a: 'Not yourself, but your partner may be able to take it if they’re an employee – your self-employment can count towards their eligibility.' },
      { q: 'Is shared parental pay taxed?', a: 'Yes, ShPP is paid through payroll with tax and National Insurance deducted.' },
      { q: 'When must shared parental leave be taken?', a: 'Within 52 weeks of the birth or adoption placement.' },
    ],
  },

  'adoption-pay-calculator': {
    howTitle: 'How to calculate adoption pay (SAP).',
    rulesTitle: 'Adoption leave and pay rules in the UK.',
    faqTitle: 'Adoption pay FAQs.',
    answer: 'Statutory Adoption Pay is 90% of average weekly earnings for 6 weeks, then £194.32 or 90% (whichever is lower) for 33 weeks. Adoption leave can last up to 52 weeks.',
    guideTitle: 'Adoption pay and leave in practice.',
    guide: [
      { h: 'How much adoption pay will I get?', body: ['- **£250 a week:** 6 weeks at £225, then 33 weeks at £194.32. Total **£7,762.56**.', '- **£600 a week:** 6 weeks at £540, then 33 weeks at £194.32. Total **£9,652.56**.', 'You need average earnings of at least £129 a week to get SAP.'] },
      { h: 'Who qualifies for adoption pay?', body: ['You must be an employee, have worked for your employer continuously for at least 26 weeks by the week you were matched with a child, earn at least £129 a week on average and give the right notice and proof (usually a matching certificate). Adoption leave itself is available from the first day of employment. ([GOV.UK – Adoption pay](https://www.gov.uk/adoption-pay-leave/eligibility))'] },
      { h: 'How much notice do you need to give for adoption leave?', body: ['Within 7 days of being matched with a child, tell your employer how much leave you want, when you want it to start and when the child is due to be placed. Give 28 days’ notice to get SAP.'] },
      { h: 'Can you work or return early during adoption leave?', body: ['You can work up to 10 keeping in touch days during adoption leave. To return early, give at least 8 weeks’ notice. You have the same right to return as after maternity leave.'] },
      { h: 'What leave does the other adoptive parent get?', body: ['Only one person in a couple can take adoption leave. The other may get paternity leave and pay, and you can share the rest as [Shared Parental Leave](/shared-parental-leave-calculator).'] },
    ],
    faqs: [
      { q: 'Is adoption pay taxed?', a: 'Yes. SAP is paid through payroll like wages.' },
      { q: 'Do I get adoption pay for a stepchild adoption?', a: 'No. Adoption leave and pay don’t apply if you’re adopting a stepchild or a family member such as a grandchild.' },
      { q: 'Do I build up holiday during adoption leave?', a: 'Yes, for the whole of adoption leave.' },
    ],
  },

  'maternity-allowance-calculator': {
    howTitle: 'How to calculate Maternity Allowance.',
    rulesTitle: 'Maternity Allowance rules in the UK.',
    faqTitle: 'Maternity Allowance FAQs.',
    answer: 'Maternity Allowance is £194.32 a week or 90% of average weekly earnings (whichever is less) for up to 39 weeks, for people who can’t get SMP. Self-employed people get £27 to £194.32.',
    guideTitle: 'Maternity Allowance in practice.',
    guide: [
      { h: 'How much Maternity Allowance will I get?', body: ['- **Employed, earning £180 a week:** 90% is £162, so **£162 a week** – £6,318 over 39 weeks.', '- **Employed, earning £400 a week:** 90% is £360, so the £194.32 rate applies – £7,578.48 over 39 weeks.', '- **Self-employed, 13 weeks of Class 2 paid:** **£194.32 a week**.', '- **Self-employed, 6 weeks of Class 2 paid:** (6 × £194.32 + 7 × £27) ÷ 13 = **£104.22 a week**.', '- **Self-employed, no Class 2 paid:** **£27 a week**.'] },
      { h: 'How do you claim Maternity Allowance?', body: ['Fill in form MA1 once you’ve been pregnant for 26 weeks. Send it with your MATB1 certificate (from your midwife or GP) and proof of earnings – such as payslips, or form SMP1 if your employer has told you that you can’t get SMP. ([GOV.UK – How to claim](https://www.gov.uk/maternity-allowance/how-to-claim))'] },
      { h: 'When does Maternity Allowance start?', body: ['It can start from the 11th week before the week your baby is due. It starts automatically the day after the birth if the baby comes early, or if you’re off work with a pregnancy-related illness in the 4 weeks before the week the baby is due.'] },
      { h: 'Which weeks count for your earnings?', body: ['The “test period” is the 66 weeks up to and including the week before the baby is due. You need to have worked in 26 of those weeks, and your earnings are averaged over the 13 weeks that give the best result.'] },
      { h: 'Can you work while getting Maternity Allowance?', body: ['You can work up to 10 days during your Maternity Allowance period without losing payment. Working more than that stops payment for the days you work.'] },
    ],
    faqs: [
      { q: 'Does Maternity Allowance affect Universal Credit?', a: 'Yes. Universal Credit is reduced pound for pound by Maternity Allowance. Other benefits may change too.' },
      { q: 'Can I get Maternity Allowance if I’m a student or unemployed?', a: 'Only if you’ve worked for at least 26 of the 66 weeks before the baby is due. Recently stopping work doesn’t stop you claiming.' },
      { q: 'How long does a Maternity Allowance claim take?', a: 'Claims usually take a few weeks. For self-employed claimants, HMRC has to confirm Class 2 contributions, so you may be paid £27 first and then backdated.' },
    ],
  },
};
