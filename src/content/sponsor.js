// Page content for the sponsor licence and right to work calculators (added 17 Dec 2026).
// Facts checked on 17 Dec 2026 against: Sponsor guidance Part 2 (v10/26) and Part 3 (v12/26), the sponsor
// glossary (v05/26), Appendix Skilled Worker (updated 8 Oct 2026) and the Employer's guide to right to work
// checks (1 October 2026). Example figures worked out with src/lib/calc/sponsor.js and tested in sponsor.test.js.
const G = {
  part2: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-part-2-sponsor-a-worker',
  part3: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-part-3-sponsor-duties-and-compliance',
  glossary: 'https://www.gov.uk/government/publications/workers-and-temporary-workers-guidance-for-sponsors-glossary',
  asw: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-worker',
  aso: 'https://www.gov.uk/guidance/immigration-rules/immigration-rules-appendix-skilled-occupations',
  rtw: 'https://www.gov.uk/government/publications/right-to-work-checks-employers-guide',
  ecs: 'https://www.gov.uk/employee-immigration-employment-status',
};

export default {
  'sponsor-reporting-deadline-calculator': {
    lead: 'Licensed sponsors must report changes to a sponsored worker within 10 working days, and changes to the organisation within 20 working days. A “working day” here means any day except Saturday, Sunday or a UK bank holiday.',
    formula: { expr: 'Report by = date of the event + 10 working days (20 for changes to your organisation)', note: 'For unauthorised absence, count from the 10th working day of absence. For a worker who hasn’t started, count from the end of the 28-day start period.' },
    example: { text: 'A sponsored worker’s pay is cut on Friday 18 December 2026. Counting 10 working days in England, skipping 25 and 28 December and 1 January, the report is due by Wednesday 6 January 2027.', value: '6 Jan 2027', unit: 'report by' },
    rulesTitle: 'Sponsor reporting time limits.',
    sections: [
      { h: 'Changes to a sponsored worker: 10 working days', body: ['Report these through “Report migrant activity” in the Sponsor Management System (SMS):', '- they don’t start work within 28 days of the start date (see below)', '- they’re absent without permission for more than 10 consecutive working days', '- they’re absent on no pay or reduced pay for more than 4 weeks in the calendar year', '- their salary is reduced from the level on the Certificate of Sponsorship (CoS)', '- their job title, core duties or role changes within the same occupation code', '- their normal work location changes, including permanent home working', '- you stop sponsoring them for any reason', '([Sponsor guidance Part 3, C1.15](' + G.part3 + '))'] },
      { h: 'Changes to your organisation: 20 working days', body: ['Changes such as a new owner, a merger or takeover, a change of address or new branches must be reported no later than 20 working days after you became aware of the change. Replacing the Authorising Officer or Key Contact is handled separately through the SMS. ([Part 3, C2.2–C2.4](' + G.part3 + '))'] },
      { h: 'What counts as a working day', body: ['Any day other than a Saturday, a Sunday or a UK bank holiday ([sponsor glossary](' + G.glossary + ')). The day of the event itself isn’t counted. Bank holidays differ: Scotland has St Andrew’s Day and 2 January, Northern Ireland has St Patrick’s Day and 12 July, so pick the right nation in Advanced mode.'] },
      { h: 'Report straight away', body: ['If you know or suspect a sponsored worker has broken the conditions of their stay, report it as soon as reasonably practicable, not within 10 days. ([Part 3, C1.14](' + G.part3 + '))'] },
    ],
    howTitle: 'How do I work out a sponsor reporting deadline?',
    answer: 'Take the date the change happened, then count forward 10 working days (20 for changes to your organisation), skipping weekends and bank holidays. The last day you count is the deadline.',
    guideTitle: 'Sponsor reporting deadlines in common situations.',
    guide: [
      { h: 'When must I report unauthorised absence?', body: ['Only once the worker has been away without your permission for more than 10 consecutive working days. The report is then due no later than 10 working days after the 10th day of absence. Report it even if you plan to keep sponsoring them, and include the date the absence started, any return date, your attempts to contact them and any pay deductions. ([Part 3, C1.19–C1.20](' + G.part3 + '))', 'Example: absence starting Monday 7 December 2026. The 10th working day is Friday 18 December, so the report is due by Wednesday 6 January 2027.'] },
      { h: 'What if a sponsored worker doesn’t start on time?', body: ['Once permission is granted, they should normally start within 28 days of the latest of: the start date on the CoS, the “valid from” date on their eVisa or vignette, or the date they were told permission was granted. If they haven’t started by the end of the 28 days, report the new start date and the reason, or stop sponsoring them. Report by the end of 10 working days after the 28-day period. ([Part 2, S3.15–S3.17](' + G.part2 + '))', 'Example: latest date 1 September 2026. The 28 days end on 29 September, so the report is due by 13 October 2026.'] },
      { h: 'Do I need to report a pay rise?', body: ['No. Salary increases don’t need reporting, except when a sponsored pre-registration nurse or midwife completes registration. Pay cuts must be reported. ([Part 3, C1.15](' + G.part3 + '))'] },
      { h: 'What are a sponsor licence holder’s duties?', body: ['Reporting changes on time, keeping records about sponsored workers, following the immigration rules and sponsor guidance, following wider UK law (such as employment and tax law), and not acting against the public good. ([Part 3, C1.11](' + G.part3 + '))'] },
      { h: 'What is the Sponsor Management System?', body: ['The Home Office’s online system for licensed sponsors. It’s where you assign Certificates of Sponsorship, report changes to workers through “Report migrant activity”, and request changes to your licence details.'] },
      { h: 'Do I need to report a change of ownership?', body: ['Yes. A merger, takeover or similar change must be reported through the SMS within 20 working days of you becoming aware of it, as must a substantial change in the nature of your business, a change in your organisation’s size or charitable status, or a relevant conviction. ([Part 3, C2.3–C2.5](' + G.part3 + '))'] },
      { h: 'Do I need to report hybrid working?', body: ['No, but you must report a change of main office or a new client site, and a move to working entirely from home with little or no need to attend a workplace. Day-to-day changes, like an occasional day at another branch, don’t need reporting. ([Part 3, C1.21–C1.25](' + G.part3 + '))'] },
    ],
    faqTitle: 'Sponsor reporting FAQs.',
    faqs: [
      { q: 'How many days do sponsors have to report changes?', a: '10 working days for changes to a sponsored worker, and 20 working days from when you became aware of a change to your organisation.' },
      { q: 'Do bank holidays count as working days for sponsor reporting?', a: 'No. The Home Office defines a working day as any day other than a Saturday, Sunday or UK bank holiday.' },
      { q: 'Is the day of the change counted?', a: 'No. Start counting from the next working day.' },
      { q: 'Where do I report changes?', a: 'In the Sponsor Management System (SMS), using “Report migrant activity” for worker changes and the change of details requests for your organisation.' },
      { q: 'What happens if I report late?', a: 'Missing reporting duties is a common reason for sponsor licences being downgraded, suspended or revoked. If a deadline has passed, report as soon as possible.' },
    ],
  },

  'sponsored-worker-unpaid-leave-calculator': {
    lead: 'A sponsored worker can be absent on no pay or reduced pay for up to 4 weeks in a calendar year. Over that, the sponsor must normally stop sponsoring them, unless the absence is for a permitted reason or there are compelling reasons to carry on, which must be reported.',
    formula: { expr: 'Limit = 4 × days they normally work a week', note: 'Counted 1 January to 31 December, as one long absence or several short ones added together. Sick leave and statutory family leave don’t count.' },
    example: { text: 'A worker on 3 days a week has a limit of 3 × 4 = 12 working days. After 8 days of unpaid leave this year, they ask for 5 more: that’s 13, which is over the limit.', value: '13 of 12', unit: 'days' },
    rulesTitle: 'The 4-week unpaid absence rule.',
    sections: [
      { h: 'How the 4 weeks is measured', body: ['By the worker’s normal working pattern: someone working 5 days a week can have 20 working days, someone on 3 days a week 12. It counts both single and repeated absences in the calendar year (1 January to 31 December). For Scale-up Workers it runs over the period you’re responsible for sponsoring them instead. ([Sponsor guidance Part 2, S4.19–S4.21](' + G.part2 + '))'] },
      { h: 'Absences that don’t count', body: ['You don’t have to stop sponsoring someone who is on no or reduced pay because of:', '- statutory maternity, paternity, adoption, shared parental, parental or neonatal care leave', '- sick leave', '- jury service, or attending court as a witness', '- legally organised industrial action', '- helping with a national or international humanitarian or environmental crisis, if you agreed to it', 'These should still be reported through the SMS when they take the worker past 4 weeks. ([Part 2, S4.26–S4.27](' + G.part2 + '))'] },
      { h: 'What to do when the limit is passed', body: ['Either stop sponsoring the worker and report it, or report the absence (reasons, length and any change to pay) if a permitted reason applies or you believe there are compelling reasons to continue. UKVI may cancel the worker’s permission if it doesn’t accept the reasons. Report within 10 working days. ([Part 2, S4.22 and S4.28](' + G.part2 + '))'] },
    ],
    howTitle: 'Can a Skilled Worker take unpaid leave?',
    answer: 'Yes, up to 4 weeks of their normal working pattern in a calendar year: 20 working days for someone on 5 days a week. Sick leave and statutory family leave aren’t counted.',
    guideTitle: 'Unpaid leave for sponsored workers in common situations.',
    guide: [
      { h: 'Does reduced pay count, or only unpaid leave?', body: ['Both count. Days on reduced pay, such as a period on half pay that isn’t sick or family leave, are added to unpaid days towards the 4 weeks.'] },
      { h: 'Does sick pay count as reduced pay?', body: ['No. Sick leave is a permitted absence, even if the worker is only on statutory sick pay.'] },
      { h: 'Can a sponsored worker take a long trip home unpaid?', body: ['Only within the 4 weeks, unless they use paid annual leave for the rest. A month of unpaid leave on top of holiday would take most full-time workers past 20 working days. Annual leave on full pay doesn’t count.'] },
      { h: 'Is unauthorised absence the same thing?', body: ['No. Any absence without your permission for more than 10 consecutive working days must be reported, whether or not you cut their pay. Use the [sponsor reporting deadline calculator](/sponsor-reporting-deadline-calculator) for the date. ([Part 2, S4.23](' + G.part2 + '))'] },
      { h: 'Do I need to report shorter unpaid absences?', body: ['No, but keeping your own record makes it easier to see when someone is close to the limit. ([Part 2, S4.24](' + G.part2 + '))'] },
    ],
    faqTitle: 'Sponsored worker unpaid leave FAQs.',
    faqs: [
      { q: 'Is the 4-week limit per year or per visa?', a: 'Per calendar year, 1 January to 31 December, for most routes. For Scale-up Workers it covers the time you’re responsible for sponsoring them.' },
      { q: 'How many days is 4 weeks for a part-time sponsored worker?', a: '4 times the days they normally work a week. 3 days a week gives 12 days; 4 days gives 16.' },
      { q: 'Does maternity leave count towards the 4 weeks?', a: 'No. Statutory maternity, paternity, adoption, shared parental, parental and neonatal care leave are permitted absences.' },
      { q: 'Do bank holidays count?', a: 'Only if they’re normally working days for that worker. The limit follows their normal working pattern.' },
    ],
  },

  'skilled-worker-salary-calculator': {
    lead: 'A Skilled Worker’s salary must meet both a general threshold (£41,700 a year in most cases) and the going rate for their occupation code, adjusted for their hours. This calculator checks both, including after a pay cut or a change of hours.',
    formula: { expr: 'Salary ≥ general threshold, and salary ≥ going rate × weekly hours ÷ 37.5', note: 'Only the first 48 hours a week count towards the general threshold. All hours count for the going rate. Some options use 90%, 80% or 70% of the going rate.' },
    example: { text: 'A job at 30 hours a week on £40,000, with a going rate of £45,000. Going rate for 30 hours: £45,000 × 30 ÷ 37.5 = £36,000, which is met. But the £41,700 general threshold isn’t reduced for part time, so the salary is £1,700 short.', value: '£1,700', unit: 'short' },
    rulesTitle: 'Skilled Worker salary rules.',
    sections: [
      { h: 'Skilled Worker minimum salary and thresholds', body: ['Most workers need at least £41,700 a year and the full going rate. Lower general thresholds apply in some cases ([Appendix Skilled Worker, SW 4](' + G.asw + ')):', '- £37,500 and 90% of the going rate: PhD relevant to the job', '- £33,400 and 80%: PhD in a relevant STEM subject', '- £33,400 and the going rate: job on the Immigration Salary List', '- £33,400 and 70%: new entrant (for example under 26, or working towards professional registration)', '- £25,000 and the going rate: listed health or education job on a national pay scale'] },
      { h: 'Workers first sponsored before 4 April 2024', body: ['Workers who held Skilled Worker permission under the rules before 4 April 2024, and have had it continuously since, can use lower thresholds until 4 April 2030: £31,300, or £28,200, £25,000 for the other options. The same applies to Health and Care ASHE salary jobs. ([SW 4.2](' + G.asw + '))'] },
      { h: 'What counts as salary', body: ['Guaranteed basic gross pay. Not overtime, shift or bonus pay, allowances (such as London weighting), employer pension or NI, benefits in kind, one-off payments or expenses. ([SW 14.2](' + G.asw + '))'] },
      { h: 'Hours', body: ['Going rates in Appendix Skilled Occupations are for a 37.5-hour week and are pro-rated to the hours on the CoS. Over 48 hours a week, only pay for the first 48 hours counts towards the general threshold. The Home Office example: 60 hours at £15 an hour counts as £37,440, not £46,800. ([SW 14.3–14.4](' + G.asw + '))'] },
    ],
    howTitle: 'How do I check a Skilled Worker salary?',
    answer: 'Find the going rate for the occupation code in Appendix Skilled Occupations, multiply it by the weekly hours ÷ 37.5, then check the salary is at least that and at least the general threshold (£41,700 in most cases).',
    guideTitle: 'Skilled Worker salary in common situations.',
    guide: [
      { h: 'Can I cut a sponsored worker’s pay?', body: ['Only if the new salary still meets all the salary rules for their route, or an exception applies, such as a temporary cut in hours for health reasons backed by an occupational health assessment. You must report any pay cut through the SMS within 10 working days. If the new pay doesn’t meet the rules, you must stop sponsoring them. ([Part 2, S4.29–S4.31](' + G.part2 + '))'] },
      { h: 'Does the general threshold go down for part-time workers?', body: ['No. The going rate is pro-rated to the hours, but the general threshold stays the same. A part-time worker needs a higher hourly rate to reach it.'] },
      { h: 'What is the going rate for a Skilled Worker visa?', body: ['The going rate is the minimum pay the Home Office sets for each occupation code, listed in Tables 1 to 5 of [Appendix Skilled Occupations](' + G.aso + '), against the 4-digit occupation (SOC 2020) code on the Certificate of Sponsorship. Health and education jobs (Tables 3 to 5) use national pay scale rates, which are pro-rated as the appendix sets out, so enter the rate for the worker’s hours.', 'Workers first sponsored before 4 April 2024 (options F to J) use the lower going rates in Tables 2, 2aa and 2a. ([SW 8.1](' + G.asw + '))'] },
      { h: 'How often is the worker paid the going rate?', body: ['Each pay period must cover the going rate for every hour worked, and over any 3 months (if paid monthly) the pay must be at least a quarter of the required yearly salary. ([SW 14.3B](' + G.asw + '))'] },
    ],
    faqTitle: 'Skilled Worker salary FAQs.',
    faqs: [
      { q: 'Do allowances count towards the Skilled Worker salary?', a: 'No. Only guaranteed basic pay counts. Allowances, overtime, bonuses and benefits are left out.' },
      { q: 'Is the going rate based on 37.5 hours or 40?', a: '37.5 hours. It’s pro-rated up or down to the hours on the Certificate of Sponsorship.' },
      { q: 'Does the salary have to meet the National Living Wage too?', a: 'Yes. Sponsored workers must be paid at least the National Minimum Wage for every hour worked, like any other worker.' },
    ],
  },

  'right-to-work-check-calculator': {
    lead: 'Employers must re-check the right to work of anyone with time-limited permission on or before the day it ends, to keep their protection from a civil penalty. No follow-up check is needed for British or Irish citizens, people with settled status or EU Settlement Scheme status.',
    formula: { expr: 'Follow-up check by = the date their permission ends', note: 'With a Positive Verification Notice (PVN), protection lasts 6 months from the date on the notice.' },
    example: { text: 'A worker’s permission ends on 31 March 2027. The follow-up check must be done by 31 March 2027. If they apply to extend before then and it’s still pending, the employer has until 28 April 2027 to get a PVN.', value: '31 Mar 2027', unit: 'check by' },
    rulesTitle: 'Right to work follow-up checks.',
    sections: [
      { h: 'Who needs a follow-up check', body: ['Anyone whose first check showed time-limited permission to work, if you want to keep employing them after it ends. The check doesn’t have to be the same type as the first one. No follow-up check is needed if the first check showed settled status or EU Settlement Scheme status. ([Employer’s guide to right to work checks, section 4](' + G.rtw + '))'] },
      { h: 'If they’ve applied to extend', body: ['If on the day permission ends you’re reasonably satisfied they made an in-time application, appeal or administrative review that’s still pending, your protection carries on for up to 28 calendar days. Use that time to get a Positive Verification Notice from the [Employer Checking Service](' + G.ecs + ') or do an online check. The ECS aims to reply within 5 working days. ([Employer’s guide](' + G.rtw + '))'] },
      { h: 'Positive Verification Notices', body: ['A PVN gives you protection for 6 months from the date on the notice. Do a follow-up check before it runs out. If, during that time, they’re granted permission, do a full right to work check to extend your protection for the new permission. A solicitor’s letter on its own isn’t enough.'] },
      { h: 'Keeping records', body: ['Keep a copy of each check for the whole time they work for you and for 2 years after. Record the date the check was done. To track re-check dates for your whole team, use the free [right to work checklist and tracker](/right-to-work-checklist).'] },
    ],
    howTitle: 'When do I need to re-check right to work?',
    answer: 'On or before the date the worker’s current permission ends. With a PVN, before the 6 months on the notice run out. Not at all for British or Irish citizens, or people with settled or EU Settlement Scheme status.',
    guideTitle: 'Right to work re-checks in common situations.',
    guide: [
      { h: 'What if the worker can’t prove their right to work on the day?', body: ['It doesn’t always mean they’ve lost it: they may have 3C leave while an in-time application is decided, or a share code may not be working. Give them a reasonable chance to prove it, and use the Employer Checking Service. The UKVI Resolution Centre (0300 790 6268) helps with online status problems.'] },
      { h: 'Do I need to re-check someone with pre-settled status?', body: ['No. EU Settlement Scheme status, pre-settled or settled, doesn’t need a follow-up check under the current guidance.'] },
      { h: 'What happens if I miss the date?', body: ['You lose your statutory excuse from that date. If the worker turns out not to have the right to work, you could face a civil penalty for each illegal worker.'] },
      { h: 'Does the 28-day grace period apply to new starters?', body: ['No. It only applies to follow-up checks. For someone who hasn’t started yet, wait until you can do a full check or get a 6-month PVN.'] },
    ],
    faqTitle: 'Right to work check FAQs.',
    faqs: [
      { q: 'How often do I need to do right to work checks?', a: 'Once before employment starts, then again before time-limited permission ends. There’s no set yearly re-check.' },
      { q: 'How long does a Positive Verification Notice last?', a: '6 months from the date on the notice.' },
      { q: 'How long must I keep right to work check copies?', a: 'For the whole of the employment and 2 years after it ends.' },
      { q: 'Do I need to re-check British citizens?', a: 'No. British and Irish citizens have unlimited right to work, so no follow-up check is needed.' },
    ],
  },
};
