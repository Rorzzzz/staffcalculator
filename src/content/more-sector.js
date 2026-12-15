// Page content for the NHS and teacher calculators added 15 Dec 2026. Sources: NHS Employers pay scales 2026/27 and
// NHS Terms and Conditions of Service Handbook; NHSBSA contribution tiers; DfE School teachers' pay and conditions
// document 2026; DfE TPS 2024 valuation (member rates 2026-27); Burgundy Book; DfE 'Recruiting a headteacher'.
// Examples worked out with src/lib/calc/sector.js (checked 15 Dec 2026).
const L = {
  nhsPay: 'https://www.nhsemployers.org/articles/pay-scales-202627',
  nhsTcs: 'https://www.nhsemployers.org/publications/tchandbook',
  nhsPen: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme',
  stpcd: 'https://assets.publishing.service.gov.uk/media/6ad21656dfa45fcb6753cb0b/School_teachers_pay_and_conditions_document_and_guidance_2026.pdf',
  tps: 'https://assets.publishing.service.gov.uk/media/6a451b70e50f952c9b89e2bd/Teachers_Pension_Scheme_E_W_2024_Actuarial_Valuation_Results.pdf',
  burgundy: 'https://www.local.gov.uk/sites/default/files/documents/download-burgundy-book-pd-853.pdf',
  head: 'https://assets.publishing.service.gov.uk/media/6628c402b0ace32985a7e516/Recruiting-a-headteacher-v2.pdf',
};

export default {
  'nhs-pay-calculator': {
    lead: 'NHS staff on Agenda for Change contracts in England are paid on 2026/27 pay scales from 1 April 2026: a band set by job evaluation, a step within the band, plus any high cost area supplement, unsocial hours and overtime.',
    formula: { expr: 'take-home = band pay × hours ÷ 37.5 + HCAS + unsocial hours + overtime − NHS pension − tax − NI', note: 'NHS pension is 5.2% to 12.5% of pensionable pay depending on your actual annual pensionable pay, and comes off before tax.' },
    example: { text: 'Band 5 entry step, full time outside London: £32,073 a year. NHS pension at 8.3% (£2,662.06), tax £3,368.19 and NI £1,559.76 leave £24,482.99 – £2,040.25 a month.', value: '£2,040.25', unit: 'a month' },
    rulesTitle: 'Agenda for Change pay scales 2026/27.',
    sections: [
      { h: 'Annual pay by band (full time, outside London)', body: ['- [Band 2](/nhs-band-2-salary): £25,272', '- [Band 3](/nhs-band-3-salary): £25,760 → £27,476', '- [Band 4](/nhs-band-4-salary): £28,392 → £31,157', '- [Band 5](/nhs-band-5-salary): £32,073 → £34,592 → £39,043', '- [Band 6](/nhs-band-6-salary): £39,959 → £42,170 → £48,117', '- [Band 7](/nhs-band-7-salary): £49,387 → £51,932 → £56,515', '- [Band 8a](/nhs-band-8a-salary): £57,528 → £60,417 → £64,750', '- [Band 8b](/nhs-band-8b-salary): £66,582 → £70,896 → £77,368', '- [Band 8c](/nhs-band-8c-salary): £79,504 → £84,346 → £91,609', '- [Band 8d](/nhs-band-8d-salary): £94,356 → £100,140 → £108,814', '- [Band 9](/nhs-band-9-salary): £112,782 → £119,583 → £129,783', 'Band 1 (£25,272) is closed to new entrants. ([NHS Employers – Pay scales 2026/27](' + L.nhsPay + '))'] },
      { h: 'Pay steps', body: ['Bands 5 to 9 have an entry, intermediate and top step: 2 years to the intermediate step, then 2 more (band 5) or 3 more (bands 6–9) to the top. Bands 3 and 4 have two steps, after 2 and 3 years. Moving up a step depends on meeting the required standards at your pay step review. ([NHS Terms and Conditions Handbook](' + L.nhsTcs + '))'] },
      { h: 'High cost area supplements (London weighting)', body: ['- Inner London: 20% of basic pay, minimum £5,794, maximum £8,746', '- Outer London: 15%, minimum £4,870, maximum £6,137', '- Fringe: 5%, minimum £1,346, maximum £2,270', 'HCAS is pensionable, but it isn’t used to work out overtime or unsocial hours payments.'] },
      { h: 'Unsocial hours and overtime', body: ['- Saturdays and weekday nights (8pm–6am): band 1 +47%, band 2 +41%, band 3 +35%, bands 4–9 +30%', '- Sundays and public holidays: band 1 +94%, band 2 +83%, band 3 +69%, bands 4–9 +60%', '- Overtime (bands 1–7): time and a half, double time on public holidays. Bands 8 and 9 don’t get overtime payments.', '- Part-timers are paid plain time for extra hours until they pass 37.5 hours that week.'] },
    ],
    howTitle: 'How is NHS take-home pay worked out?',
    answer: 'Start from your band and step, pro rata to your hours, add HCAS, unsocial hours and overtime, then take off NHS pension (before tax), income tax and NI.',
    guideTitle: 'NHS pay in common situations.',
    guide: [
      { h: 'How much does a band 5 nurse take home?', body: ['At the entry step, full time outside London: £2,040.25 a month. At the top step (£39,043) the pension rate rises to 9.8% and take-home is £2,380.84 a month.'] },
      { h: 'How much do unsocial hours add?', body: ['A band 5 entry nurse averaging 8 hours a week of nights or Saturdays and 7.5 hours on Sundays earns about £5,900 a year extra (30% and 60% of the £16.40 hourly rate), taking take-home from £2,040.25 to about £2,323.65 a month. If more than half of a weekday night or evening shift falls between 8pm and 6am, the whole shift gets the night rate.'] },
      { h: 'How is London weighting worked out?', body: ['It’s a percentage of basic pay with a floor and a ceiling. A band 6 entry nurse in inner London gets 20% of £39,959 = £7,992, total £47,951. A band 2 in inner London gets the £5,794 minimum because 20% would be less.'] },
      { h: 'What about part-time staff?', body: ['Basic pay and HCAS are pro rata to your hours (37.5 is full time). Extra hours are paid at plain time until you pass 37.5 in the week, then at overtime rates.'] },
    ],
    faqTitle: 'NHS pay FAQs.',
    faqs: [
      { q: 'When did the 2026/27 NHS pay award start?', a: 'The 2026/27 Agenda for Change rates took effect from 1 April 2026.' },
      { q: 'What is the NHS pension contribution for 2026/27?', a: 'Based on actual annual pensionable pay: 5.2% up to £13,259, 6.5% to £28,854, 8.3% to £35,155, 9.8% to £52,778, 10.7% to £67,668, and 12.5% above. ([NHSBSA](' + L.nhsPen + '))' },
      { q: 'Does this cover Scotland, Wales and Northern Ireland?', a: 'No – these are the England pay scales. Scotland, Wales and Northern Ireland set their own Agenda for Change rates.' },
      { q: 'What is the NHS hourly rate for band 5?', a: '£16.40 at the entry step, £17.69 at the intermediate step and £19.97 at the top step.' },
      { q: 'Can I take time off instead of overtime pay?', a: 'Yes, by agreement, at plain time. If you can’t take it within three months for operational reasons, it must be paid at the overtime rate.' },
      { q: 'Is overtime pensionable?', a: 'No. In the NHS Pension Scheme, hours above whole time (37.5 a week) are overtime and aren’t pensionable, and nor is the extra half of time-and-a-half. Part-time staff’s additional hours up to whole time are pensionable at their standard rate, and the calculator counts them. ([NHSBSA – Pensionable additional hours for part-time staff](https://www.nhsbsa.nhs.uk/pensionable-additional-hours-part-time-staff))' },
    ],
  },

  'nhs-annual-leave-calculator': {
    lead: 'NHS Agenda for Change staff get 27 days’ annual leave plus 8 bank holidays on appointment, rising to 29 days after 5 years’ NHS service and 33 days after 10 years. For part-timers and long shifts it’s worked out in hours.',
    formula: { expr: 'leave hours = (annual leave days + 8 bank holidays) × 7.5 × hours a week ÷ 37.5', note: 'Divide by your shift length to see it in shifts. Joining or leaving part way through the leave year: pro rata.' },
    example: { text: 'Full time, under 5 years: (27 + 8) × 7.5 = 262.5 hours – 35 days of 7.5 hours, or 22.8 shifts of 11.5 hours.', value: '262.5 hours', unit: 'a year' },
    rulesTitle: 'NHS annual leave rules.',
    sections: [
      { h: 'Entitlement by service', body: ['- On appointment: 27 days + 8 bank holidays', '- After 5 years’ NHS service: 29 days + 8', '- After 10 years: 33 days + 8', 'NHS Wales staff get one extra day. ([NHS Terms and Conditions Handbook, section 13](' + L.nhsTcs + '))'] },
      { h: 'Hours, not days, for non-standard shifts', body: ['Where staff work shifts other than 7½ hours, leave and bank holidays should be worked out in hours, so people on long shifts get the same leave as colleagues on standard days.'] },
      { h: 'Part-time staff and bank holidays', body: ['Part-timers get bank holidays pro rata, rounded up to the nearest half day, added to their annual leave. They then book any bank holiday they would normally work as annual leave.'] },
      { h: 'What counts as service', body: ['Continuous previous service with any NHS employer counts. Employers can choose to count relevant work outside the NHS.'] },
    ],
    howTitle: 'How much annual leave do NHS staff get?',
    answer: '27 days plus 8 bank holidays to start, 29 after 5 years and 33 after 10 years – 262.5, 277.5 or 307.5 hours a year for a full-time worker.',
    guideTitle: 'NHS annual leave in common situations.',
    guide: [
      { h: 'How much leave for 22.5 hours a week?', body: ['With 6 years’ service: (29 + 8) × 7.5 × 22.5 ÷ 37.5 = 166.5 hours.'] },
      { h: 'How many 12-hour shifts is my leave?', body: ['Divide the hours by your paid shift length. A full-time worker with 262.5 hours and 11.5-hour paid shifts has about 22.8 shifts.'] },
      { h: 'What if I start part way through the leave year?', body: ['Leave is pro rata to the part of the year you work. Starting on 1 October in an April–March leave year, a full-timer with under 5 years’ service gets 182 ÷ 365 × 262.5 = 130.9 hours. Employers may round this locally.'] },
      { h: 'Is holiday pay just basic pay?', body: ['No. NHS holiday pay includes regular unsocial hours, overtime, HCAS and recruitment and retention premia, based on what you’d have earned at work – usually averaged over the previous 3 months, or 52 weeks for irregular hours.'] },
    ],
    faqTitle: 'NHS annual leave FAQs.',
    faqs: [
      { q: 'When do I get 29 days?', a: 'After 5 years’ reckonable NHS service.' },
      { q: 'When do I get 33 days?', a: 'After 10 years’ reckonable NHS service.' },
      { q: 'Does previous NHS service count?', a: 'Yes, continuous previous service with any NHS employer counts towards annual leave.' },
      { q: 'If I work a bank holiday, do I get time back?', a: 'Yes – equivalent time off in lieu at plain time, as well as the pay for the hours worked.' },
      { q: 'Does NHS Wales get more leave?', a: 'Yes, one extra day of annual leave on appointment.' },
    ],
  },

  'teacher-pay-calculator': {
    lead: 'Teachers in maintained schools in England are paid on the School Teachers’ Pay and Conditions Document scales. From 1 September 2026 the main pay range runs from £34,069 to £46,940 outside London.',
    formula: { expr: 'take-home = pay point × contract % + allowances − Teachers’ Pension − tax − NI', note: 'Teachers’ Pension is 7.4% to 12% of actual pensionable pay, taken before tax.' },
    example: { text: 'M1 outside London, full time: £34,069. Teachers’ Pension at 7.4% (£2,521.11), tax £3,795.58 and NI £1,719.48 leave £26,032.83 – £2,169.40 a month.', value: '£2,169.40', unit: 'a month' },
    rulesTitle: 'Teacher pay scales from September 2026.',
    sections: [
      { h: 'Teacher pay scale 2026/27: main pay range (M1 to M6)', body: ['- Rest of England: M1 £34,069, M2 £36,042, M3 £38,400, M4 £40,941, M5 £43,529, M6 £46,940', '- London fringe: £35,602 to £48,479', '- Outer London: £39,196 to £52,241', '- Inner London: £41,729 to £54,131', '([DfE – School teachers’ pay and conditions document 2026](' + L.stpcd + '))'] },
      { h: 'Upper pay scale (U1 to U3) and leading practitioners', body: ['- Upper pay range (rest of England): U1 £49,134, U2 £50,956, U3 £52,835', '- Upper pay range, inner London: £59,650 to £64,684; outer London £54,047 to £58,120; fringe £50,625 to £54,328', '- Leading practitioners: £53,847 to £81,861 outside London'] },
      { h: 'Unqualified teacher pay scale', body: ['- Rest of England: U1 £23,732, U2 £26,075, U3 £28,758, U4 £31,124, U5 £33,811, U6 £36,494', '- Inner London: £29,336 to £42,429'] },
      { h: 'Leadership pay scale (heads, deputies and assistant heads)', body: ['The leadership pay range from September 2026 runs from £53,586 to £148,829 outside London (inner London £63,709 to £158,863). A headteacher’s range depends on the school’s headteacher group, set by pupil numbers – for example group 1 is £60,619 to £80,652 and group 8 is £104,059 to £148,829 outside London. Deputy and assistant head pay is set by the school within the leadership range.'] },
      { h: 'Allowances', body: ['- TLR1: £10,531 to £17,819', '- TLR2: £3,651 to £8,913', '- TLR3 (fixed-term): £727 to £3,600', '- SEN allowance: £2,885 to £5,690'] },
      { h: 'Teachers’ Pension 2026-27', body: ['By actual annual salary: 7.4% up to £36,198.99, 8.9% to £48,727.99, 9.9% to £57,776.99, 10.5% to £76,572.99, 11.6% to £104,413.99, 12% above. ([DfE – TPS valuation](' + L.tps + '))', 'These tiers may change from April 2027: the Department for Education consulted from 7 August to 30 October 2026 on draft 2027 regulations that rebalance member contribution tiers after the latest scheme valuation. The final rates aren’t published yet. ([DfE consultation](https://consult.education.gov.uk/teachers-pension-scheme-team/the-teachers-pension-scheme-miscellaneous-regulati/))'] },
    ],
    howTitle: 'How is a teacher’s take-home pay worked out?',
    answer: 'Find your pay point for your area, multiply by your contract percentage, add allowances, then take off Teachers’ Pension (before tax), income tax and NI.',
    guideTitle: 'Teacher pay in common situations.',
    guide: [
      { h: 'What does an early career teacher take home?', body: ['On M1 outside London, £2,169.40 a month. In inner London (£41,729), the pension rate is 8.9% and take-home is £2,549.49 a month.'] },
      { h: 'What does a part-time teacher get?', body: ['Salary and allowances are paid pro rata. A 0.6 teacher on M3 earns £23,040 and takes home £1,562.08 a month. Directed time is the same proportion of the 1,265 hours a full-timer can be directed.'] },
      { h: 'What will pay be from September 2027?', body: ['The 2026 document already sets the September 2027 ranges: M1 £35,092 to M6 £48,349, and U1 £50,609 to U3 £54,421 outside London. Choose “From Sept 2027” in the advanced mode.'] },
      { h: 'How is supply teacher pay worked out?', body: ['Teachers employed day to day are paid on the assumption that a full year is 195 days. M1 ÷ 195 = £174.71 a day; M6 = £240.72. Agencies set their own rates.'] },
    ],
    faqTitle: 'Teacher pay FAQs.',
    faqs: [
      { q: 'What is the M6 teacher salary?', a: '£46,940 outside London from September 2026 (fringe £48,479, outer London £52,241, inner London £54,131).' },
      { q: 'What is the M1 teacher salary?', a: '£34,069 outside London from September 2026, rising to £41,729 in inner London.' },
      { q: 'What is the teacher pay rise for 2026?', a: '3.5% on all pay ranges, allowances and advisory points from 1 September 2026 (5% on the minimum of the unqualified range outside London), then 3% from 1 September 2027.' },
      { q: 'Do academies use these pay scales?', a: 'Academies can set their own pay, but many follow the STPCD scales. Check your contract.' },
      { q: 'Does this cover Wales or Scotland?', a: 'No. Teacher pay in Wales and Scotland is set separately; these are the England scales.' },
      { q: 'What is a TLR?', a: 'A teaching and learning responsibility payment for extra responsibilities. TLR2 is £3,651 to £8,913 a year from September 2026.' },
      { q: 'Is the TLR pensionable?', a: 'Yes, TLRs count as salary for the Teachers’ Pension Scheme and are included in the pension worked out here.' },
      { q: 'Are pay points compulsory?', a: 'No – the M1–M6 and U1–U3 points are advisory. Schools must pay within the minimum and maximum of each range.' },
    ],
  },

  'teacher-resignation-dates-calculator': {
    lead: 'Teacher resignation dates in England and Wales maintained schools are set by the Burgundy Book: resign by 31 October, 28 February (29 in a leap year) or 31 May to leave at the end of that term.',
    formula: { expr: 'teachers: 31 Oct → 31 Dec · end of Feb → 30 Apr · 31 May → 31 Aug', note: 'Headteachers give a month more: 30 Sep → 31 Dec · 31 Jan → 30 Apr · 30 Apr → 31 Aug.' },
    example: { text: 'Handing in notice on 15 December 2026, the next deadline is 28 February 2027 – resign by then to leave on 30 April 2027. Miss it and the next is 31 May 2027 to leave on 31 August.', value: '30 April 2027', unit: 'leaving date' },
    rulesTitle: 'Teacher notice rules.',
    sections: [
      { h: 'Teachers', body: ['Under the Burgundy Book, teachers give at least 2 months’ notice to leave on 31 December or 30 April, and 3 months to leave on 31 August. ([Burgundy Book](' + L.burgundy + '))'] },
      { h: 'Headteachers', body: ['Headteachers give at least 3 months’ notice, or 4 months to leave at the end of the summer term: resign by 30 September, 31 January or 30 April. ([DfE – Recruiting a headteacher](' + L.head + '))'] },
      { h: 'Who it applies to', body: ['The Burgundy Book covers teachers in maintained schools in England and Wales. Academies, free schools and independent schools often use the same dates, but your contract decides – check it first.'] },
    ],
    howTitle: 'When do teachers have to resign by?',
    answer: '31 October to leave at Christmas, 28 February (29 in a leap year) to leave at Easter, and 31 May to leave in the summer. Headteachers resign a month earlier.',
    guideTitle: 'Resigning as a teacher.',
    guide: [
      { h: 'What if I miss the deadline?', body: ['Your school can hold you to the next leaving date. You can ask to be released early, but the head and governors don’t have to agree.'] },
      { h: 'What if the deadline falls in half term or a weekend?', body: ['The deadline is still the date your notice must be received. Hand it in before the break and keep proof of the date.'] },
      { h: 'Does my notice have to be in writing?', body: ['Give it in writing, addressed to the headteacher (or the chair of governors if you are the head), and keep a copy.'] },
      { h: 'What about academy or independent school contracts?', body: ['Use the advanced mode to enter a different notice period from your contract. Many contracts also say you can only leave at the end of a term.'] },
    ],
    faqTitle: 'Teacher resignation FAQs.',
    faqs: [
      { q: 'When is the teacher resignation deadline for the summer term?', a: '31 May, to leave on 31 August.' },
      { q: 'When is the deadline to leave at Easter?', a: 'The last day of February, to leave on 30 April.' },
      { q: 'When is the deadline to leave at Christmas?', a: '31 October, to leave on 31 December.' },
      { q: 'How much notice does a headteacher give?', a: 'At least 3 months, or 4 months for the summer term.' },
      { q: 'Am I paid over the summer if I leave on 31 August?', a: 'Yes, to 31 August – unless you’re moving to another employer whose school opens for the autumn term before 1 September, in which case pay runs to the day before it opens.' },
    ],
  },
};
