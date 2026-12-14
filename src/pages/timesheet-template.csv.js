// Weekly timesheet as a CSV with live formulas (Excel, Google Sheets, Numbers): hours = finish − start − break,
// crossing midnight handled with MOD. Rows 2–8 are Monday–Sunday.
export function GET() {
  const rows = [
    ['Name', '', '', '', '', '', ''],
    ['Week starting (Monday)', '', '', '', '', '', ''],
    ['Contracted hours a week', '', '', '', '', '', ''],
    ['', '', '', '', '', '', ''],
    ['Day', 'Date', 'Start (HH:MM)', 'Finish (HH:MM)', 'Unpaid break (mins)', 'Hours worked', 'Notes'],
  ];
  const first = rows.length + 1; // spreadsheet row of Monday
  ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach((d, i) => {
    const r = first + i;
    const date = i === 0 ? '=IF(B2="","",B2)' : `=IF(B2="","",B2+${i})`;
    rows.push([d, date, '', '', '', `=IF(OR(C${r}="",D${r}=""),"",ROUND(MOD(D${r}-C${r},1)*24-N(E${r})/60,2))`, '']);
  });
  const last = first + 6;
  rows.push(['Total hours', '', '', '', '', `=SUM(F${first}:F${last})`, '']);
  rows.push(['Overtime (over contracted hours)', '', '', '', '', `=IF(B3="","",MAX(0,F${last + 1}-B3))`, '']);
  rows.push(['', '', '', '', '', '', '']);
  rows.push(['Employee signature and date', '', '', '', '', '', '']);
  rows.push(['Manager signature and date', '', '', '', '', '', '']);
  rows.push(['Free template from staffcalculator.co.uk/timesheet-template. Keep for at least 6 years (minimum wage records).', '', '', '', '', '', '']);
  const esc = (x) => (/[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x);
  const csv = '﻿' + rows.map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n';
  return new Response(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
