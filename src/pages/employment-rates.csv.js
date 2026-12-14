// /employment-rates.csv – the same figures as /employment-rates, for Excel or Google Sheets.
import { ratesTable, RATES_YEARS } from '../lib/ratesTable.js';
import { CHECKED } from '../data/rates.js';

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';

export function GET() {
  const lines = [['Section', 'Rate', RATES_YEARS.now, RATES_YEARS.next, 'Proposed?', 'GOV.UK source'].map(q).join(',')];
  for (const g of ratesTable()) {
    for (const r of g.rows) lines.push([g.title, r.label, r.now, r.next.text, r.next.proposed ? 'Yes' : '', g.src.url].map(q).join(','));
  }
  lines.push('', q('Source: StaffCalculator (https://www.staffcalculator.co.uk/employment-rates), checked against GOV.UK on ' + CHECKED + '. Guidance only – not legal advice.'));
  // BOM so Excel opens the £ signs correctly.
  return new Response('﻿' + lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
