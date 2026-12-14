import { annualLeave } from '../../lib/calc/holiday.js';
import { formatAmount, num } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { todayISO } from '../../data/rates.js';
import { useForm, n, Calc, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function AnnualLeave() {
  const [s, set] = useForm({ ent: '28', carried: '2', taken: '5', booked: '3', start: todayISO().slice(0, 4) + '-01-01', today: '' });
  const today = s.today || todayISO();
  const out = annualLeave({ entitlement: n(s.ent, { allowZero: false }), carried: n(s.carried) || 0, taken: n(s.taken) || 0, booked: n(s.booked) || 0, yearStart: s.start, today });
  const ok = out.status === 'ok';
  const value = ok ? formatAmount(out.remaining) : null;
  const inputs = (
    <>
      <Fields>
        <Field label="Leave for the year" sub="Including bank holidays if they come out of it" value={s.ent} onInput={(v) => set({ ent: v })} suffix="days" width="60px" />
        <Field label="Carried over from last year" value={s.carried} onInput={(v) => set({ carried: v })} suffix="days" width="60px" />
      </Fields>
      <Fields>
        <Field label="Already taken" value={s.taken} onInput={(v) => set({ taken: v })} suffix="days" width="60px" />
        <Field label="Booked but not taken yet" value={s.booked} onInput={(v) => set({ booked: v })} suffix="days" width="60px" />
      </Fields>
      <Fields>
        <Field label="Leave year starts" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Work out to" sub="Leave blank for today" type="date" value={s.today} onInput={(v) => set({ today: v })} />
      </Fields>
    </>
  );
  const result = (
    <Result label="Leave left to book" example={!s._touched} value={value} unit={ok ? (out.remaining === 1 ? 'day' : 'days') : ''}
      summary={ok ? `${num(out.total)} days this year, minus ${num(n(s.taken) || 0)} taken and ${num(n(s.booked) || 0)} booked.` : 'Enter the leave for the year.'}>
      {ok && out.remaining < 0 && <div class="r-warn">More leave is taken or booked than they have for the year.</div>}
      {ok && <Bars rows={[{ label: 'Used', value: (n(s.taken) || 0) + (n(s.booked) || 0), text: num((n(s.taken) || 0) + (n(s.booked) || 0)) }, { label: 'Total', value: out.total, text: num(out.total) }]} />}
      {ok && out.accrued !== null && <div class="r-box">Built up so far by {formatDate(today, { short: true })}: <b>{formatAmount(out.accrued)} days</b> ({out.monthsStarted} of 12 months{n(s.carried) ? ', plus carry-over' : ''}). If you use the accrual system, {out.availableNow >= 0 ? `${formatAmount(out.availableNow)} days can be taken now.` : `they’ve taken ${formatAmount(-out.availableNow)} days more than they’ve built up.`}</div>}
      {ok && <Steps rows={[['Entitlement + carried over', `${num(out.total)} days`], ['Taken', `${num(n(s.taken) || 0)} days`], ['Booked', `${num(n(s.booked) || 0)} days`], ['Left to book', `${num(out.remaining)} days`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
