import { workingDays, addWorkingDays } from '../../lib/calc/time.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, n, Calc, Seg, Field, Fields, Weekdays, Check, Result, Steps } from './ui.jsx';
import { REGIONS } from './BankHoliday.jsx';

export default function WorkingDays() {
  const [s, set] = useForm({ mode: 'between', start: '2026-12-21', end: '2027-01-01', add: '10', region: 'england-and-wales', days: [1, 2, 3, 4, 5], skip: true });
  const between = s.mode === 'between';
  const out = between
    ? workingDays({ start: s.start, end: s.end, workDays: s.days, region: s.region, skipBankHolidays: s.skip })
    : addWorkingDays({ start: s.start, n: n(s.add, { allowZero: false }), workDays: s.days, region: s.region, skipBankHolidays: s.skip });
  const ok = out.status === 'ok' && s.days.length > 0;
  const msg = { start: 'Enter a start date.', end: 'Enter an end date.', n: 'Enter a number of working days.' };
  const inputs = (
    <>
      <Seg label="I want to" options={[['Count days between', 'between'], ['Add working days', 'add']]} value={s.mode} onChange={(v) => set({ mode: v })} />
      <Fields>
        <Field label={between ? 'Start date' : 'From'} type="date" value={s.start} onInput={(v) => set({ start: v })} />
        {between ? <Field label="End date" sub="Included" type="date" value={s.end} onInput={(v) => set({ end: v })} />
          : <Field label="Working days to add" value={s.add} onInput={(v) => set({ add: v })} mode="numeric" suffix="days" width="60px" />}
      </Fields>
      <Seg label="Bank holidays for" options={REGIONS} value={s.region} onChange={(v) => set({ region: v })} />
      <Weekdays label="Working days" value={s.days} onChange={(v) => set({ days: v })} />
      <Check label="Skip bank holidays" checked={s.skip} onChange={(v) => set({ skip: v })} />
    </>
  );
  const result = between ? (
    <Result label="Working days" example={!s._touched} value={ok ? out.count : null} unit={ok ? (out.count === 1 ? 'day' : 'days') : ''}
      summary={ok ? `From ${formatDate(s.start, { weekday: true })} to ${formatDate(s.end, { weekday: true })}, both included.` : s.days.length ? out.reason || msg[out.missing] : 'Choose at least one working day.'}>
      {ok && out.outsideBankHolidayData && <div class="r-warn">We only hold bank holidays for 2025–2028, so dates outside those years may be off.</div>}
      {ok && <Steps rows={[['Calendar days', String(out.calendarDays)], ['Non-working days', String(out.weekends)], ['Bank holidays skipped', String(out.skipped.length)], ...out.skipped.map((b) => ['  ' + b.title, formatDate(b.date, { short: true })])]} />}
    </Result>
  ) : (
    <Result label={`${n(s.add) || ''} working days later`} example={!s._touched} value={ok ? formatDate(out.date, { short: true }) : null} long
      summary={ok ? `${formatDate(out.date, { weekday: true })}, counting from the day after ${formatDate(s.start)}.` : s.days.length ? msg[out.missing] : 'Choose at least one working day.'} />
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
