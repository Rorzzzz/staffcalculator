import { bankHolidayShare } from '../../lib/calc/holiday.js';
import { num } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { BANK_HOLIDAYS_YEARS } from '../../data/bankHolidays.js';
import { useForm, Calc, Seg, Weekdays, Result, Bars } from './ui.jsx';

export const REGIONS = [['England & Wales', 'england-and-wales'], ['Scotland', 'scotland'], ['N. Ireland', 'northern-ireland']];

export default function BankHoliday() {
  const [s, set] = useForm({ region: 'england-and-wales', year: '2027', days: [1, 2, 3] });
  const out = bankHolidayShare({ region: s.region, year: s.year, workDays: s.days });
  const ok = out.status === 'ok';
  const years = BANK_HOLIDAYS_YEARS.filter((y) => y >= '2026');
  const inputs = (
    <>
      <Seg label="Where do they work?" options={REGIONS} value={s.region} onChange={(v) => set({ region: v })} />
      <Seg label="Year" options={years.map((y) => [y, y])} value={s.year} onChange={(v) => set({ year: v })} />
      <Weekdays label="Days they work" value={s.days} onChange={(v) => set({ days: v })} />
    </>
  );
  let line = '';
  if (ok) line = out.difference > 0 ? `Their fair share is ${num(out.difference)} more than the bank holidays on their days – give that as extra leave if bank holidays are on top of their allowance.`
    : out.difference < 0 ? `${num(-out.difference)} more bank holidays fall on their days than their fair share – they’d book those from their leave allowance.`
    : 'The bank holidays on their days match their fair share exactly.';
  const result = (
    <Result label="Fair pro rata share" example={!s._touched} value={ok ? num(out.proRata) : null} unit="days"
      summary={ok ? `${out.total} bank holidays in ${s.year} × ${s.days.length} days ÷ 5. ${out.onWorkDays} fall on their working days.` : 'Choose the days they work.'}>
      {ok && <Bars rows={[{ label: 'On their days', value: out.onWorkDays, text: String(out.onWorkDays) }, { label: 'Fair share', value: out.proRata, text: num(out.proRata) }]} />}
      {ok && <div class="r-box">{line}</div>}
      {ok && (
        <details class="steps" open>
          <summary>Bank holidays on their days</summary>
          {out.list.map((b) => <div class="step" key={b.date}><span style={{ color: out.onDays.includes(b) ? '#5FD9C8' : '#A1A1A6' }}>{b.title}</span><span>{formatDate(b.date, { weekday: true, short: true })}</span></div>)}
        </details>
      )}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
