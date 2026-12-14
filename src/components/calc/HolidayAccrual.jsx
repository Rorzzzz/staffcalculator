import { holidayAccrual } from '../../lib/calc/holiday.js';
import { money, num } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, n, Calc, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function HolidayAccrual() {
  const [s, set] = useForm({ ent: '28', start: '2026-01-01', leave: '2026-06-30', taken: '10', rate: '100' });
  const out = holidayAccrual({ entitlement: n(s.ent, { allowZero: false }), yearStart: s.start, leaveDate: s.leave, taken: n(s.taken) || 0, dayRate: n(s.rate, { allowZero: false }) });
  const ok = out.status === 'ok';
  const msg = { entitlement: 'Enter the yearly holiday entitlement.', yearStart: 'Enter the date the leave year starts.', leaveDate: 'Enter the leaving date.' };
  const inputs = (
    <>
      <Field label="Holiday for a full year" sub="Including bank holidays if part of it" value={s.ent} onInput={(v) => set({ ent: v })} suffix="days" width="60px" />
      <Fields>
        <Field label="Leave year starts" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Last day of employment" type="date" value={s.leave} onInput={(v) => set({ leave: v })} />
      </Fields>
      <Fields>
        <Field label="Holiday taken this leave year" value={s.taken} onInput={(v) => set({ taken: v })} suffix="days" width="60px" />
        <Field label="A day’s holiday pay" sub="Optional – for the payout" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} placeholder="–" width="80px" />
      </Fields>
      <div class="hint" style={{ marginTop: '-12px' }}>Need a day rate? Use the <a href="/holiday-pay-calculator">holiday pay calculator</a>.</div>
    </>
  );
  const owed = ok && out.owed >= 0;
  const result = (
    <Result label={ok && !owed ? 'Holiday taken over' : 'Holiday owed'} example={!s._touched} value={ok ? num(Math.abs(out.owed)) : null} unit="days"
      summary={ok ? `${num(out.accrued)} days built up by ${formatDate(s.leave)}, minus ${num(n(s.taken) || 0)} taken.` : out.reason || msg[out.missing]}>
      {ok && out.pay !== null && (owed
        ? <div class="r-box">Unused holiday pay: <b>{money(out.pay)}</b> before tax and NI.</div>
        : <div class="r-box">They’ve taken {num(-out.owed)} days more than built up ({money(-out.pay)}). This can only be deducted from final pay if the contract or a written agreement allows it.</div>)}
      {ok && <Bars rows={[{ label: 'Taken', value: n(s.taken) || 0, text: num(n(s.taken) || 0) }, { label: 'Built up', value: out.accrued, text: num(out.accrued) }]} />}
      {ok && <Steps rows={[['Days in leave year worked', `${out.daysWorked} of ${out.daysInYear}`], ['Built up', `${num(n(s.ent))} × ${out.daysWorked} ÷ ${out.daysInYear} = ${num(out.accrued)} days`], ['Owed', `${num(out.owed)} days`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
