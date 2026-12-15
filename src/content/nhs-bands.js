// NHS band salary pages and the NHS pay scales page, generated from the 2026/27 Agenda for Change rates (rates.js) so
// every figure matches NHS Employers' tables. Example roles: NHS Health Careers 'Agenda for Change – pay rates'
// (checked 15 Dec 2026). Take-home figures from nhsPay() in sector.js.
import { rateOn } from '../data/rates.js';
import { nhsPay, nhsScotPay, nhsWalesPay, hcas } from '../lib/calc/sector.js';

const r = rateOn('nhs', '2026-12-15');
const D = '2026-12-15';
const gbp = (x) => '£' + (Math.round(x * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 });
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const pct = (x) => `${Math.round(x * 1000) / 10}%`;
const L = { pay: 'https://www.nhsemployers.org/articles/pay-scales-202627', tcs: 'https://www.nhsemployers.org/publications/tchandbook', pen: 'https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme', careers: 'https://www.healthcareers.nhs.uk/working-health/working-nhs/nhs-pay-and-benefits/agenda-change-pay-rates' };

export const ROLES = {
  '2': 'domestic support worker, housekeeping assistant, driver, domestic team leader, security officer, secretary/typist and healthcare assistant',
  '3': 'emergency care assistant and occupational therapy support worker',
  '4': 'assistant practitioner, audio visual technician, pharmacy technician, dental nurse and trainee psychological wellbeing practitioner',
  '5': 'ICT test analyst and many newly qualified clinical professionals such as nurse, operating department practitioner (ODP), podiatrist and therapeutic radiographer',
  '6': 'school nurse, experienced paramedic, estates officer, health records manager and clinical psychology trainee',
  '7': 'communications manager, estates manager, high intensity therapist and advanced speech and language therapist',
  '8a': 'consultant prosthetist/orthotist, dental laboratory manager, project and programme management, modern matron (nursing) and nurse consultant (mental health nursing)',
  '8b': 'strategic management, head of education and training, clinical physiology service manager and head orthoptist',
  '8c': 'head of human resources, consultant clinical scientist (molecular genetics/cytogenetics) and consultant paramedic',
  '8d': 'consultant psychologist (8c–8d), estates manager, chief nurse and chief finance manager',
  '9': 'podiatric consultant (surgery), chief finance manager and director of estates and facilities',
};

const BANDS = ['2', '3', '4', '5', '6', '7', '8a', '8b', '8c', '8d', '9'];
const stepNames = (n) => (n === 1 ? ['Single rate'] : n === 2 ? ['Entry', 'Top'] : ['Entry', 'Intermediate', 'Top']);

function bandPage(b) {
  const band = r.bands[b];
  const a = band.annual, h = band.hourly, n = a.length;
  const names = stepNames(n);
  const years = r.stepYears[b] || [];
  const calc = a.map((_, i) => nhsPay({ band: b, step: i, date: D }));
  const [uSat, uSun] = r.unsocial[b] || r.unsocial.other;
  const ot = r.overtimeBands.includes(b);
  const idx = BANDS.indexOf(b), prev = BANDS[idx - 1], next = BANDS[idx + 1];
  const range = n > 1 ? `${gbp(a[0])} to ${gbp(a[n - 1])}` : gbp(a[0]);
  const reach = years.length ? years.reduce((x, y) => x + y, 0) : 0;
  const pt = nhsPay({ band: b, step: 0, hours: 22.5, date: D });
  const stepLine = (i) => `- ${names[i]}${i > 0 ? ` (after ${years.slice(0, i).reduce((x, y) => x + y, 0)} years)` : ''}: ${gbp(a[i])} a year, ${gbp(a[i] / 12)} a month, ${gbp(h[i])} an hour`;
  const london = a.map((ft, i) => `- ${names[i]}: inner London ${gbp(ft + hcas(ft, 'inner', r))}, outer London ${gbp(ft + hcas(ft, 'outer', r))}, fringe ${gbp(ft + hcas(ft, 'fringe', r))}`);
  const thLine = (i) => `${names[i].toLowerCase()} ${gbp(calc[i].monthly)}`;
  const cmp = [];
  if (prev) cmp.push(`Band ${prev} runs ${r.bands[prev].annual.length > 1 ? `${gbp(r.bands[prev].annual[0])} to ${gbp(r.bands[prev].annual.at(-1))}` : gbp(r.bands[prev].annual[0])} ([band ${prev} salary](/nhs-band-${prev}-salary)).`);
  if (next) cmp.push(`Band ${next} starts at ${gbp(r.bands[next].annual[0])} – ${gbp(r.bands[next].annual[0] - a[n - 1])} more than the top of band ${b} ([band ${next} salary](/nhs-band-${next}-salary)).`);

  return {
    lead: `An NHS band ${b} salary in 2026/27 is ${range} a year for a full-time Agenda for Change post in England (37.5 hours a week), from 1 April 2026${n > 1 ? `, depending on your pay step` : ''}.`,
    formula: { expr: `band ${b} take-home = step pay × hours ÷ 37.5 + London weighting − NHS pension − tax − NI`, note: `NHS pension for band ${b} is ${[...new Set(calc.map((c) => pct(c.pensionRate)))].join(' to ')} of pensionable pay, taken before tax.` },
    example: { text: `Band ${b}${n > 1 ? ' entry step' : ''}, full time outside London: ${gbp(a[0])} a year. After NHS pension (${pct(calc[0].pensionRate)}), income tax and NI, take-home is ${gbp(calc[0].year)} a year – ${gbp(calc[0].monthly)} a month.`, value: gbp(calc[0].monthly), unit: 'a month' },
    rulesTitle: `Band ${b} pay for 2026/27.`,
    sections: [
      { h: `Band ${b} pay by step`, body: [...a.map((_, i) => stepLine(i)), ...(b === '2' ? ['Band 1 is paid the same £25,272 but has been closed to new entrants since 1 December 2018.'] : []), `([NHS Employers – Pay scales 2026/27](${L.pay}))`] },
      { h: `Band ${b} pay in and around London`, body: [...london, 'High cost area supplements are 20% (inner), 15% (outer) and 5% (fringe) of basic pay, within a minimum and maximum.'] },
      { h: `Typical band ${b} jobs`, body: [`NHS Health Careers gives these examples of band ${b} roles: ${ROLES[b]}. ([NHS Health Careers](${L.careers}))`] },
      { h: `Unsocial hours and overtime in band ${b}`, body: [`- Saturdays and weekday nights (8pm–6am): time plus ${Math.round(uSat * 100)}%`, `- Sundays and public holidays: time plus ${Math.round(uSun * 100)}%`, ot ? '- Overtime: time and a half, or double time on public holidays' : '- Overtime: not paid – the Handbook excludes bands 8 and 9 from overtime payments', `([NHS Terms and Conditions Handbook](${L.tcs}))`] },
    ],
    howTitle: `How much does a band ${b} take home?`,
    answer: `Full time outside London, after NHS pension, tax and NI: ${a.map((_, i) => thLine(i)).join(', ')} a month.`.replace('single rate ', ''),
    guideTitle: `Band ${b} pay questions.`,
    guide: [
      n > 1 && { h: `How long does it take to reach the top of band ${b}?`, body: [`${reach} years: ${years.map((y, i) => `${y} years to the ${names[i + 1].toLowerCase()} step`).join(', then ')}. Each step depends on meeting the required standards at your pay step review, and continuous NHS service counts.`] },
      { h: `How much is band ${b} an hour?`, body: [`${a.map((_, i) => `${gbp(h[i])}${n > 1 ? ` (${names[i].toLowerCase()})` : ''}`).join(', ')} basic. ${ot ? `Overtime is ${a.map((_, i) => gbp(Math.round(h[i] * 1.5 * 100) / 100)).join(' / ')} an hour at time and a half.` : 'There’s no overtime rate in this band.'}`] },
      { h: `What does band ${b} pay part time?`, body: [`At 22.5 hours a week (60%), the ${n > 1 ? 'entry step' : 'band'} is ${gbp(pt.gross)} a year and about ${gbp(pt.monthly)} a month take-home. NHS pension is ${pct(pt.pensionRate)} at that pay, because the rate depends on actual pay, not the full-time salary.`] },
      { h: `How does band ${b} compare with the bands either side?`, body: [cmp.join(' ')] },
    ].filter(Boolean),
    faqTitle: `NHS band ${b} salary FAQs.`,
    faqs: [
      { q: `What is the NHS band ${b} salary for 2026/27?`, a: `${range} a year full time in England, from 1 April 2026.` },
      { q: `What is band ${b} take-home pay a month?`, a: cap(`${a.map((_, i) => thLine(i)).join(', ')} – full time outside London, in the NHS pension, with a 1257L tax code and no student loan.`.replace(/^single rate /, '')) },
      ...(['5', '6', '7'].includes(b) ? [{ q: `What is a band ${b} nurse salary?`, a: `Nurses are paid the same Agenda for Change rate as everyone else in the band: ${range} a year full time in England in 2026/27, plus London weighting and unsocial hours where they apply.` }] : []),
      { q: `How much NHS pension does band ${b} pay?`, a: `${new Set(calc.map((c) => c.pensionRate)).size === 1 ? pct(calc[0].pensionRate) + (n > 1 ? ' at every step' : '') : a.map((_, i) => `${pct(calc[i].pensionRate)} at the ${names[i].toLowerCase()} step`).join(', ')}, based on actual pensionable pay. ([NHSBSA](${L.pen}))` },
      { q: `Does band ${b} get London weighting?`, a: `Yes – a high cost area supplement in inner London, outer London and the fringe. At the ${n > 1 ? 'entry step' : 'band rate'} it adds ${gbp(hcas(a[0], 'inner', r))} in inner London.` },
      { q: 'Do these rates apply in Scotland, Wales and Northern Ireland?', a: `No – these are the England rates. In Scotland, band ${b} is ${(() => { const x = rateOn('nhsScotland', D).bands[b].annual; return x.length > 1 ? `${gbp(x[0])} to ${gbp(x.at(-1))}` : gbp(x[0]); })()} for a 36-hour week – see [NHS Scotland pay scales](/nhs-scotland-pay-scales). Wales has its own rates too ([NHS Wales pay scales](/nhs-wales-pay-scales)), as does Northern Ireland.` },
    ],
  };
}

const hub = (() => {
  const rows = BANDS.map((b) => {
    const a = r.bands[b].annual;
    return `- [Band ${b}](/nhs-band-${b}-salary): ${a.length > 1 ? `${gbp(a[0])} to ${gbp(a.at(-1))}` : gbp(a[0])}`;
  });
  const b5 = nhsPay({ band: '5', date: D });
  return {
    lead: 'The NHS pay scales for 2026/27 – Agenda for Change bands 2 to 9 in England – took effect on 1 April 2026. Each band has up to three pay steps, plus London weighting where it applies.',
    formula: { expr: 'pay = band step × hours ÷ 37.5 + high cost area supplement', note: 'Unsocial hours and overtime are paid on top. NHS pension is 5.2% to 12.5% of pensionable pay.' },
    example: { text: `Band 5 entry step, full time outside London: ${gbp(32073)} a year, ${gbp(32073 / 12)} a month, £16.40 an hour – ${gbp(b5.monthly)} a month take-home after NHS pension, tax and NI.`, value: gbp(32073), unit: 'a year' },
    rulesTitle: 'Agenda for Change pay bands 2026/27.',
    sections: [
      { h: 'Agenda for Change pay rates by band', body: [...rows, `Band 1 (£25,272) is closed to new entrants. ([NHS Employers – Pay scales 2026/27](${L.pay}))`] },
      { h: 'Pay steps', body: ['Bands 5 to 9 have an entry, intermediate and top step: 2 years to the intermediate step, then 2 more (band 5) or 3 more (bands 6–9) to the top. Bands 3 and 4 have two steps. Band 2 has one rate. Moving up depends on meeting the standards at your pay step review.'] },
      { h: 'London weighting', body: ['- Inner London: 20% of basic pay, £5,794 minimum, £8,746 maximum', '- Outer London: 15%, £4,870 minimum, £6,137 maximum', '- Fringe: 5%, £1,346 minimum, £2,270 maximum'] },
      { h: 'NHS pension contributions 2026/27', body: [`By actual annual pensionable pay: 5.2% up to £13,259, 6.5% to £28,854, 8.3% to £35,155, 9.8% to £52,778, 10.7% to £67,668, 12.5% above. ([NHSBSA](${L.pen}))`] },
    ],
    howTitle: 'How do NHS pay scales work?',
    answer: 'Your job is matched to a band (2 to 9). You start at the entry step and move up after set years, to a top step. London weighting, unsocial hours and overtime are added on top.',
    guideTitle: 'NHS pay scales in common situations.',
    guide: [
      { h: 'Which band is a newly qualified nurse?', body: ['Band 5. NHS Health Careers lists newly qualified nurses, ODPs, podiatrists and therapeutic radiographers as band 5 examples. See the [band 5 salary](/nhs-band-5-salary) page.'] },
      { h: 'How is part-time NHS pay worked out?', body: ['Basic pay and London weighting are pro rata to your hours: 22.5 hours is 60% of the full-time rate. Use the table’s advanced mode to set your hours.'] },
      { h: 'When is the next NHS pay rise?', body: ['Pay scales change each April once that year’s award is confirmed. The 2026/27 award was 3.3% from 1 April 2026. The 2027/28 award hasn’t been announced yet; this page will update when NHS Employers publishes the new rates.'] },
    ],
    faqTitle: 'NHS pay scales FAQs.',
    faqs: [
      { q: 'What are the Agenda for Change pay scales for 2026/27?', a: 'Band 2 £25,272; band 3 £25,760–£27,476; band 4 £28,392–£31,157; band 5 £32,073–£39,043; band 6 £39,959–£48,117; band 7 £49,387–£56,515; band 8a £57,528–£64,750; band 8b £66,582–£77,368; band 8c £79,504–£91,609; band 8d £94,356–£108,814; band 9 £112,782–£129,783.' },
      { q: 'Who is on Agenda for Change?', a: 'All NHS staff except doctors, dentists and very senior managers.' },
      { q: 'Do these pay scales cover Scotland and Wales?', a: 'No – these are the England rates. Scotland has its own, on a 36-hour week: see [NHS Scotland pay scales](/nhs-scotland-pay-scales). Wales publishes its own ([NHS Wales pay scales](/nhs-wales-pay-scales)), as does Northern Ireland.' },
      { q: 'What is the NHS hourly rate for band 5?', a: '£16.40 at the entry step, £17.69 intermediate and £19.97 at the top.' },
    ],
  };
})();

const scot = (() => {
  const S = rateOn('nhsScotland', D);
  const SB = ['1', ...BANDS];
  const up = (b) => b.toUpperCase();
  const rng = (b) => { const a = S.bands[b].annual; return a.length > 1 ? `${gbp(a[0])} to ${gbp(a.at(-1))}` : gbp(a[0]); };
  const e5 = nhsScotPay({ band: '5', date: D });
  const th = (b, i) => nhsScotPay({ band: b, step: i, date: D });
  const pt = nhsScotPay({ band: '5', step: 0, hours: 18, date: D });
  const years = (b) => { const y = S.stepYears[b]; return y ? y.reduce((x, z) => x + z, 0) : 0; };
  const L2 = { pay: 'https://www.publications.scot.nhs.uk/files/pcs2026-afc-01.pdf', pen: 'https://pensions.gov.scot/sites/default/files/2026-03/2026_03_-_NHS_Employee_contribution_tier_bandings_from_1_April_2026.pdf' };
  const tiers = [['Up to £13,330', '5.7%'], ['£13,331 to £28,987', '6.4%'], ['£28,988 to £34,302', '7.0%'], ['£34,303 to £43,038', '8.7%'], ['£43,039 to £45,134', '9.8%'], ['£45,135 to £54,862', '10.5%'], ['£54,863 to £59,369', '11.2%'], ['£59,370 to £83,026', '11.6%'], ['£83,027 and above', '12.7%']];
  const e = r.bands['5'].annual[0], sc = S.bands['5'].annual[0];
  return {
    lead: `NHS Scotland pay scales for 2026/27 run from ${gbp(S.bands['1'].annual[0])} (band 1) to ${gbp(S.bands['9'].annual.at(-1))} (top of band 9) a year for full-time Agenda for Change staff, on a 36-hour week, from 1 April 2026.`,
    formula: { expr: 'pay = pay point × hours ÷ 36', note: 'Take-home also takes off NHS Scotland pension (5.7% to 12.7% of pensionable pay), Scottish income tax and NI.' },
    example: { text: `Band 5 entry point, full time: ${gbp(sc)} a year (${gbp(S.bands['5'].hourly[0])} an hour). After NHS pension at ${pct(e5.pensionRate)} (${gbp(e5.pension)}), Scottish income tax (${gbp(e5.takeHome.year.tax)}) and NI (${gbp(e5.takeHome.year.ni)}), take-home is ${gbp(e5.year)} a year – ${gbp(e5.monthly)} a month.`, value: gbp(e5.monthly), unit: 'a month' },
    rulesTitle: 'NHS Scotland Agenda for Change pay 2026/27.',
    sections: [
      { h: 'Pay range by band', body: [...SB.map((b) => `- Band ${up(b)}: ${rng(b)}`), `([Scottish Government – PCS(AFC)2026/1, Annex B](${L2.pay}))`] },
      { h: 'How long until the next pay point?', body: [...SB.filter((b) => S.stepYears[b]).map((b) => (S.stepYears[b].length > 1 ? `- Band ${up(b)}: ${S.stepYears[b].map((y) => `${y} years`).join(', then ')} – top of the band after ${years(b)} years` : `- Band ${up(b)}: top point after ${years(b)} years`)), 'Band 1 has a single rate. The years come from the full pay journey in Annex C of the circular.'] },
      { h: 'The 36-hour week', body: ['Full time in NHS Scotland is 36 hours a week from 1 April 2026, and the published hourly rates are based on it. Part-time pay is the full-time rate × your hours ÷ 36.'] },
      { h: 'NHS Scotland pension contributions 2026/27', body: [...tiers.map(([a, b]) => `- ${a}: ${b}`), `These are the rates for pay in 2026/27 (Table 2), based on actual pensionable pay. If you were in the scheme on 31 March and 1 April, your rate is set from last year’s actual pay using Table 1, which has slightly lower thresholds. ([SPPA Circular 2026/03](${L2.pen}))`] },
    ],
    howTitle: 'How much does each band take home in Scotland?',
    answer: `Full time, in the NHS pension, with a standard tax code: ${['2', '5', '6', '7', '8a'].map((b) => `band ${up(b)} ${gbp(th(b, 0).monthly)} to ${gbp(th(b, S.bands[b].annual.length - 1).monthly)}`).join(', ')} a month.`,
    guideTitle: 'NHS Scotland pay in common situations.',
    guide: [
      { h: 'How does NHS Scotland pay compare with England?', body: [`Scotland pays more for a shorter week. Band 5 starts at ${gbp(sc)} for 36 hours (${gbp(S.bands['5'].hourly[0])} an hour) in Scotland, against ${gbp(e)} for 37.5 hours (${gbp(r.bands['5'].hourly[0])} an hour) in England. Scotland also has two pay points in band 2 and only two in bands 8A to 9, and London weighting doesn’t apply. See the [England pay scales](/nhs-pay-scales).`] },
      { h: 'Could the 2026/27 rates still go up?', body: ['Yes. The 2025-27 deal guarantees each year’s award is at least 1 percentage point above average CPI inflation. If inflation from January to December 2026 averages more than 2.75%, pay will be adjusted by an inflation guarantee payment once the figures are known. The 2025/26 rates were raised by 0.15% this way in January 2026.'] },
      { h: 'What does part-time NHS Scotland pay look like?', body: [`At 18 hours a week (half of 36), band 5 entry is ${gbp(pt.gross)} a year, about ${gbp(pt.monthly)} a month take-home. The pension rate is ${pct(pt.pensionRate)}, because it depends on actual pay, not the full-time rate.`] },
      { h: 'Why is my take-home different from England at the same salary?', body: ['Scottish income tax has six bands (19% to 48%), so someone earning over about £33,500 pays more tax than in England, and the NHS Scotland pension rates differ too. The table uses Scottish tax for take-home.'] },
    ],
    faqTitle: 'NHS Scotland pay scales FAQs.',
    faqs: [
      { q: 'What is the NHS Scotland band 5 salary for 2026/27?', a: `${rng('5')} a year full time (36 hours), from 1 April 2026.` },
      { q: 'What is the NHS Scotland band 6 salary?', a: `${rng('6')} a year full time in 2026/27.` },
      { q: 'What was the NHS Scotland pay rise for 2026/27?', a: '3.75% on the revised 2025/26 rates, which had already been raised to a 4.4% award under the inflation guarantee.' },
      { q: 'What is the lowest NHS Scotland salary?', a: `${gbp(S.bands['1'].annual[0])} (band 1), or ${gbp(S.bands['1'].hourly[0])} an hour – above the real Living Wage, as NHS Scotland is a Living Wage employer.` },
      { q: 'How much NHS pension do I pay in Scotland?', a: '5.7% to 12.7% of pensionable pay, depending on your actual pay. The 2026/27 bands are listed above.' },
    ],
  };
})();

const wales = (() => {
  const W = rateOn('nhsWales', D);
  const WB = BANDS;
  const rng = (b) => { const a = W.bands[b]; return a.length > 1 ? `${gbp(a[0])} to ${gbp(a.at(-1))}` : gbp(a[0]); };
  const steps = (b) => { const a = W.bands[b]; const nm = stepNames(a.length); return a.map((x, i) => `${nm[i].toLowerCase()} ${gbp(x)}`).join(', '); };
  const e5 = nhsWalesPay({ band: '5', date: D });
  const th = (b, i) => nhsWalesPay({ band: b, step: i, date: D });
  const L3 = { pay: 'https://www.nhs.wales/files/pc-resources/afc-w-02-2026-payroll-correction-band-3-pdf/' };
  const eng = r.bands['5'].annual;
  return {
    lead: `NHS Wales pay scales for 2026/27 run from ${gbp(W.bands['2'][0])} (band 2) to ${gbp(W.bands['9'].at(-1))} (top of band 9) a year for full-time Agenda for Change staff, from 1 April 2026.`,
    formula: { expr: 'take-home = step pay − NHS pension − income tax − NI', note: 'NHS Wales staff are in the NHS Pension Scheme for England and Wales: 5.2% to 12.5% of pensionable pay.' },
    example: { text: `Band 5 entry step, full time: ${gbp(W.bands['5'][0])} a year. After NHS pension at ${pct(e5.pensionRate)} (${gbp(e5.pension)}), income tax (${gbp(e5.takeHome.year.tax)}) and NI (${gbp(e5.takeHome.year.ni)}), take-home is ${gbp(e5.year)} a year – ${gbp(e5.monthly)} a month.`, value: gbp(e5.monthly), unit: 'a month' },
    rulesTitle: 'NHS Wales Agenda for Change pay 2026/27.',
    sections: [
      { h: 'Pay by band and step', body: [...WB.map((b) => `- Band ${b}: ${W.bands[b].length > 1 ? steps(b) : gbp(W.bands[b][0])}`), `Band 1 (${gbp(W.bands['1'][0])}) is closed to new entrants. ([Welsh Government – Pay Letter AfC(W) 02/2026, Annex 1](${L3.pay}))`] },
      { h: 'How long until the next step?', body: ['- Band 3: 2 years to the top step', '- Band 4: 3 years to the top step', '- Band 5: 2 years to intermediate, then 2 more to the top', '- Bands 6 to 9: 2 years to intermediate, then 3 more to the top', 'Moving up depends on meeting the standards at your pay step review. Band 2 has one rate.'] },
      { h: 'The band 3 correction', body: [`A pay letter on 1 June 2026 raised the band 3 entry step by 1.95%, to ${gbp(W.bands['3'][0])}, to restore the gap above band 2. If you were paid the lower band 3 rate from April, your payroll should have corrected it.`] },
    ],
    howTitle: 'How much does each band take home in Wales?',
    answer: `Full time, in the NHS pension, with a 1257L tax code: ${['2', '5', '6', '7', '8a'].map((b) => W.bands[b].length > 1 ? `band ${b} ${gbp(th(b, 0).monthly)} to ${gbp(th(b, W.bands[b].length - 1).monthly)}` : `band ${b} ${gbp(th(b, 0).monthly)}`).join(', ')} a month.`,
    guideTitle: 'NHS Wales pay in common situations.',
    guide: [
      { h: 'How does NHS Wales pay compare with England?', body: [`Wales pays slightly more at every step. Band 5 runs ${rng('5')} in Wales against ${gbp(eng[0])} to ${gbp(eng.at(-1))} in England. The bands and step years are the same, and London weighting only applies in England. See the [England pay scales](/nhs-pay-scales) or [NHS Scotland pay scales](/nhs-scotland-pay-scales).`] },
      { h: 'What was the NHS Wales pay rise for 2026/27?', body: [`3.3% on the 2025/26 rates from 1 April 2026 – for example band 5 entry went from £31,516 to ${gbp(W.bands['5'][0])}. Band 3 entry got an extra correction in June 2026.`] },
      { h: 'How is part-time NHS Wales pay worked out?', body: ['Your pay is the full-time rate for your step, multiplied by your contracted hours and divided by the full-time hours for the post. The NHS pension rate is then set on your actual pay, so it is often a lower tier than the full-time salary suggests.'] },
    ],
    faqTitle: 'NHS Wales pay scales FAQs.',
    faqs: [
      { q: 'What is the NHS Wales band 5 salary for 2026/27?', a: `${rng('5')} a year full time, from 1 April 2026.` },
      { q: 'What is the NHS Wales band 6 salary?', a: `${rng('6')} a year full time in 2026/27.` },
      { q: 'What is the NHS Wales band 7 salary?', a: `${rng('7')} a year full time in 2026/27.` },
      { q: 'Does NHS Wales pay more than England?', a: `Slightly – band 5 entry is ${gbp(W.bands['5'][0] - eng[0])} a year more in Wales in 2026/27.` },
      { q: 'Is Welsh income tax different?', a: 'Welsh rates of income tax are currently the same as England’s, so take-home is worked out the same way.' },
    ],
  };
})();

export default Object.fromEntries([["nhs-wales-pay-scales", wales], ["nhs-scotland-pay-scales", scot], ['nhs-pay-scales', hub], ...BANDS.map((b) => [`nhs-band-${b}-salary`, bandPage(b)])]);
