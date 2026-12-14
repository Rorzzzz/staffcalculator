// Second content round (owner request 14 Dec 2026): only material that isn't already on each page.
// Facts checked on GOV.UK on 14 Dec 2026; figures worked out with src/lib/calc.
const L = {
  sspEmp: 'https://www.gov.uk/employers-sick-pay',
  ssp: 'https://www.gov.uk/statutory-sick-pay',
  smpEmp: 'https://www.gov.uk/employers-maternity-pay-leave',
  sppEmp: 'https://www.gov.uk/employers-paternity-pay-leave',
  sapEmp: 'https://www.gov.uk/employers-adoption-pay-leave',
  preg: 'https://www.gov.uk/working-when-pregnant-your-rights',
  pat: 'https://www.gov.uk/paternity-pay-leave',
  parental: 'https://www.gov.uk/parental-leave',
  flex: 'https://www.gov.uk/flexible-working',
  dismiss: 'https://www.gov.uk/dismiss-staff',
  dismissal: 'https://www.gov.uk/dismissal',
  ma: 'https://www.gov.uk/maternity-allowance',
};

export default {
  'ssp-calculator': {
    extra: [
      {
        title: 'SSP mistakes employers make.',
        items: [
          { h: 'Still using the old rules', body: ['Since 6 April 2026 there are no waiting days and no lower earnings limit. Payroll set up before then may still skip the first 3 days or pay nothing to staff earning under £129 a week – both are now underpayments.'] },
          { h: 'Paying for the wrong days', body: ['SSP is only paid for qualifying days – the days someone normally works. Paying a 3-day worker for 5 days off, or a 5-day worker for 7, gets the daily rate wrong.'] },
          { h: 'Missing linked spells', body: ['Spells of sickness 8 weeks or less apart link together. They count towards the same 28 weeks, so the count doesn’t restart with each spell.'] },
          { h: 'Paying company sick pay on top of SSP', body: ['Company sick pay can include SSP – it doesn’t have to be paid as well. If the policy is full pay for 4 weeks, the SSP is part of that full pay.'] },
          { h: 'Asking for a fit note too soon', body: ['Employers can only ask for a fit note if someone is off for more than 7 days in a row, including non-working days. For shorter spells they self-certify. ([GOV.UK](' + L.sspEmp + '))'] },
        ],
      },
      {
        title: 'What to do if SSP is wrong or refused.',
        items: [
          { h: 'If your employer says you don’t qualify', body: ['They must give you form SSP1 within 7 days of your first day off sick, explaining why. You can use it to claim Universal Credit or Employment and Support Allowance. ([GOV.UK – Employers’ guide](' + L.sspEmp + '))'] },
          { h: 'If you think the amount is wrong', body: ['Talk to your employer first. If that doesn’t sort it, contact HMRC’s Statutory Payment Disputes Team, which can make a formal decision on whether SSP is due. ([GOV.UK – Statutory Sick Pay](' + L.ssp + '))'] },
          { h: 'If your employer is insolvent', body: ['HMRC will pay SSP to employees who were sick when the employer became insolvent. Contact the Statutory Payment Disputes Team.'] },
        ],
      },
    ],
  },

  'bradford-factor-calculator': {
    extra: [
      {
        title: 'Bradford factor challenges and dismissals.',
        items: [
          { h: 'Why does fair process matter more from 2027?', body: ['From 1 January 2027, most employees can claim unfair dismissal after **6 months’** service instead of 2 years. More dismissals for absence can be challenged, so a score on its own won’t do – warnings, reviews and a look at the reasons behind each absence matter. ([GOV.UK – Dismissing staff](' + L.dismiss + '))'] },
          { h: 'Do part-timers score differently?', body: ['The number of spells is what drives the score, so a part-timer with the same pattern of absences scores much the same as a full-timer. But a week off is 3 days for a 3-day worker and 5 for a full-timer, which slightly lowers their total. Some employers use spells and working days lost alongside the score for this reason.'] },
          { h: 'Can an employee challenge their score?', body: ['Yes. They can check the dates are right and that protected absences (such as disability or pregnancy-related sickness) were left out, raise a grievance, and ask for a copy of their absence records under UK GDPR.'] },
          { h: 'What should happen at a trigger point?', body: ['A conversation, not a sanction: check the reasons, whether there’s an underlying health condition, whether an occupational health referral or adjustment would help, and agree what happens next. Write it down and give the employee a copy.'] },
        ],
      },
    ],
  },

  'maternity-pay-calculator': {
    extra: [
      {
        title: 'Getting maternity pay right.',
        items: [
          { h: 'Does a bonus increase maternity pay?', body: ['Yes, if it’s paid in the relevant period. Everything paid in those 8 weeks counts towards average weekly earnings. Someone on £500 a week who gets a £2,000 bonus in that period averages (8 × £500 + £2,000) ÷ 8 = £750 a week, so the first 6 weeks are paid at £675 instead of £450 – **£1,350 more**.'] },
          { h: 'What if the employer refuses SMP?', body: ['They must give form SMP1 within 7 days of deciding, and no later than 28 days after the request or the birth (whichever is earlier). It explains why and supports a claim for [Maternity Allowance](/maternity-allowance-calculator). ([GOV.UK – Employers’ guide](' + L.smpEmp + '))'] },
          { h: 'What if you think SMP is wrong?', body: ['Ask your employer to show the relevant period, the payments in it and the average they worked out. If you can’t agree, HMRC’s Statutory Payment Disputes Team can decide.'] },
          { h: 'Common employer mistakes', body: ['- Using basic salary instead of everything actually paid in the relevant period, such as overtime and bonuses.', '- Not recalculating when a pay rise falls between the start of the relevant period and the end of maternity leave.', '- Paying the old weekly rate after 6 April for weeks that fall in the new tax year.'] },
        ],
      },
    ],
  },

  'maternity-leave-calculator': {
    extra: [
      {
        title: 'Rights before and after maternity leave.',
        items: [
          { h: 'Is time off for antenatal appointments paid?', body: ['Yes. Pregnant employees get reasonable paid time off for antenatal care, including classes their doctor or midwife recommends, once they’ve told their employer about the pregnancy. Partners can take unpaid time off for 2 appointments, up to 6½ hours each. ([GOV.UK](' + L.preg + '))'] },
          { h: 'What must an employer do about health and safety?', body: ['Once told in writing about a pregnancy, the employer must check the risks of the job – such as heavy lifting, long hours on your feet or exposure to chemicals – and remove them, change the work or hours, or offer suitable alternative work. Rest facilities must be available for pregnant and breastfeeding workers.'] },
          { h: 'Can you ask for flexible working when you return?', body: ['Yes, from your first day in a job. Employees can make 2 flexible working requests in any 12 months, The employer must decide within 2 months (unless you agree longer) and can only refuse for a good business reason. ([GOV.UK – Flexible working](' + L.flex + '))'] },
          { h: 'Can you be dismissed for being pregnant?', body: ['No. Dismissal because of pregnancy or maternity leave is automatically unfair, with no minimum length of service. ([GOV.UK – Dismissal](' + L.dismissal + '))'] },
        ],
      },
    ],
  },

  'paternity-leave-calculator': {
    extra: [
      {
        title: 'Other time off for new parents.',
        items: [
          { h: 'Antenatal appointments', body: ['Partners can take unpaid time off to go to 2 antenatal appointments, up to 6½ hours each. Employees can do this from day one; agency workers after 12 weeks in the job. ([GOV.UK – Paternity leave](' + L.pat + '))'] },
          { h: 'Unpaid parental leave', body: ['Employees get **18 weeks** of unpaid parental leave for each child, up to their 18th birthday – usually no more than 4 weeks a year per child, with 21 days’ notice. ([GOV.UK – Parental leave](' + L.parental + '))'] },
          { h: 'Time off for emergencies', body: ['Employees can take a reasonable amount of unpaid time off to deal with an emergency involving a dependant, such as a child falling ill or childcare falling through.'] },
          { h: 'If you don’t qualify for paternity pay', body: ['Your employer must tell you why using form SPP1. You still get the leave itself from day one – it’s just unpaid unless your contract gives more. ([GOV.UK – Employers’ guide](' + L.sppEmp + '))'] },
        ],
      },
    ],
  },

  'shared-parental-leave-calculator': {
    extra: [
      {
        title: 'Shared parental leave in practice.',
        items: [
          { h: 'Example: splitting the year between two parents', body: ['The mother earns £600 a week and the partner £500. The mother takes 20 weeks of maternity leave: 6 weeks at £540 and 14 weeks at £194.32 = **£5,960.48** SMP. That leaves 32 weeks of SPL and 19 weeks of ShPP.', 'The partner then takes 12 weeks of SPL with ShPP: 12 × £194.32 = **£2,331.84**. The remaining 7 weeks of pay (£1,360.24) can go to either parent.'] },
          { h: 'Does sharing change the total statutory pay?', body: ['Usually not. In the example the total is £9,652.56 – exactly what the mother would get from 39 weeks of SMP – because the only 90% weeks are the first 6 weeks of SMP. The total only drops if the parent taking ShPP earns less than about £216 a week (where 90% of pay is below £194.32). Company enhanced pay is usually what makes the real difference.'] },
          { h: 'Common mistakes when booking', body: ['- The mother not giving notice to end maternity leave early (“curtailment”) – without it there’s no SPL to share.', '- Booking blocks with less than 8 weeks’ notice.', '- Using all 3 notices on small changes and having none left.'] },
        ],
      },
    ],
  },

  'adoption-pay-calculator': {
    extra: [
      {
        title: 'Adoption pay refusals and planning.',
        items: [
          { h: 'What if the employer refuses SAP?', body: ['They must give form SAP1 within 7 days of deciding, and no later than 28 days after the request or the matching date (whichever is earlier). ([GOV.UK – Employers’ guide](' + L.sapEmp + '))'] },
          { h: 'Can the employer delay adoption leave?', body: ['Only if you gave the wrong amount of notice without a reasonable excuse, and they must write to you within 28 days of your leave request.'] },
          { h: 'What happens when SAP weeks cross April?', body: ['The weekly rate is set each April. Weeks that fall after 5 April are paid at the new rate – the first 6 weeks at 90% aren’t affected because they’re based on your own earnings.'] },
          { h: 'Do employers have to match enhanced maternity pay?', body: ['Not by law, but many employers pay adopters the same enhanced pay as birth mothers. Check the policy before choosing which parent takes adoption leave.'] },
        ],
      },
    ],
  },

  'maternity-allowance-calculator': {
    extra: [
      {
        title: 'Maternity Allowance or SMP: which applies?',
        items: [
          { h: 'Employed for 26 weeks and earning at least £129 a week', body: ['You’ll usually get **SMP** from your employer, not Maternity Allowance. Check with the [maternity pay calculator](/maternity-pay-calculator).'] },
          { h: 'Changed jobs or earning less than £129 a week', body: ['If you haven’t been with your employer for 26 weeks by the qualifying week, or your average earnings are under £129 a week, your employer gives you form SMP1 and you can claim **Maternity Allowance** – as long as you earned at least £30 a week in 13 of the 66 weeks before the due date.'] },
          { h: 'Self-employed and registered with HMRC', body: ['You claim **Maternity Allowance**. The amount depends on how many weeks of Class 2 National Insurance you’ve paid – see the examples above. ([GOV.UK – Maternity Allowance](' + L.ma + '))'] },
          { h: 'Unpaid work in your spouse or civil partner’s business', body: ['You may get £27 a week for up to 14 weeks if, for at least 26 of the 66 weeks before the due date, you did unpaid work for their business and weren’t employed or self-employed yourself – and your partner was registered as self-employed and paying Class 2 contributions.'] },
        ],
      },
    ],
  },
};
