import { useState, useEffect } from 'preact/hooks';
import { BANK_HOLIDAYS } from '../../data/bankHolidays.js';
import { formatDate, daysBetween } from '../../lib/calc/dates.js';
import { todayISO } from '../../data/rates.js';
import { Seg, Actions } from './ui.jsx';
import { REGIONS } from './BankHoliday.jsx';

export default function BankHolidays2027() {
  const [region, setRegion] = useState('england-and-wales');
  const [year, setYear] = useState('2027');
  const [today, setToday] = useState(null);
  useEffect(() => setToday(todayISO()), []);
  const list = BANK_HOLIDAYS[region].filter((b) => b.date.startsWith(year));
  const next = today ? BANK_HOLIDAYS[region].find((b) => b.date >= today) : null;
  const name = REGIONS.find((r) => r[1] === region)[0];
  const copy = `Bank holidays ${year} (${name}):\n` + list.map((b) => `${formatDate(b.date, { weekday: true })} – ${b.title}${b.sub ? ' (substitute day)' : ''}`).join('\n');
  return (
    <section class="calc" aria-label="Bank holiday dates">
      <div class="calc-inputs">
        <Seg label="Where?" options={REGIONS} value={region} onChange={setRegion} />
        <Seg label="Year" options={[['2027', '2027'], ['2026', '2026'], ['2028', '2028']]} value={year} onChange={setYear} />
        <div class="hint" style={{ marginTop: 0, fontSize: '14px' }}>Official dates from GOV.UK. If a bank holiday falls on a weekend, a substitute weekday is given.</div>
      </div>
      <div class="calc-result" aria-live="polite">
        <div class="r-top"><span class="r-label">Bank holidays {year} · {name}</span></div>
        <div class="r-big"><span class="r-num">{list.length}</span><span class="r-unit">bank holidays</span></div>
        {next && <div class="r-accent">Next: {next.title}, {formatDate(next.date, { weekday: true })} – in {daysBetween(today, next.date)} day{daysBetween(today, next.date) === 1 ? '' : 's'}.</div>}
        <table class="r-table">
          <thead><tr><th scope="col">Bank holiday</th><th scope="col">Date</th></tr></thead>
          <tbody>
            {list.map((b) => <tr key={b.date}><td>{b.title}{b.sub && <span style={{ color: '#FFD58A' }}> · substitute day</span>}</td><td>{formatDate(b.date, { weekday: true, short: true })}</td></tr>)}
          </tbody>
        </table>
        <Actions copyText={copy} />
      </div>
    </section>
  );
}
