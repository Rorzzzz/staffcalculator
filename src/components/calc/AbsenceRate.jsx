import { absenceRate } from '../../lib/calc/hr.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

export default function AbsenceRate() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ lost: '340', staff: '50', days: '230', spells: '', pay: '', on: '' });
  const out = absenceRate({ daysLost: n(s.lost), staff: n(s.staff, { allowZero: false }), workingDays: n(s.days, { allowZero: false }), spells: adv ? n(s.spells) : null, dailyPay: adv ? n(s.pay, { allowZero: false }) : null, onCosts: adv ? (n(s.on) || 0) / 100 : 0 });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Working days lost to absence" sub="In the period" value={s.lost} onInput={(v) => set({ lost: v })} suffix="days" width="70px" />
      <Fields>
        <Field label="Number of staff" sub="Or full-time equivalents" value={s.staff} onInput={(v) => set({ staff: v })} suffix="staff" width="60px" />
        <Field label="Working days in the period" sub="About 230 a year after holidays" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      </Fields>
      {adv && (
        <>
          <Field label="Separate spells of absence" sub="For the frequency rate" value={s.spells} onInput={(v) => set({ spells: v })} suffix="spells" width="60px" />
          <Fields>
            <Field label="Average pay for a day" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="70px" />
            <Field label="On-costs" sub="Employer NI, pension, cover" value={s.on} onInput={(v) => set({ on: v })} placeholder="0" suffix="%" width="50px" />
          </Fields>
        </>
      )}
    </>
  );
  const result = (
    <Result label="Absence rate" example={!s._touched} value={ok ? num(out.rate, 2) + '%' : null} long
      summary={ok ? `${num(n(s.lost), 1)} days lost out of ${num(out.available, 0)} available – ${num(out.perEmployee, 1)} days per person.` : 'Enter days lost, staff and working days.'}>
      {ok && out.frequency != null && <div class="r-accent">Frequency rate: {num(out.frequency, 2)} spells per person.</div>}
      {ok && out.cost != null && <div class="r-accent">Cost of absence: {money(out.cost)}{(n(s.on) || 0) > 0 ? ` including ${num(n(s.on), 0)}% on-costs` : ''}.</div>}
      {ok && <Steps rows={[['Days available', `${num(n(s.staff), 1)} × ${num(n(s.days), 0)} = ${num(out.available, 0)}`], ['Absence rate', `${num(n(s.lost), 1)} ÷ ${num(out.available, 0)} × 100 = ${num(out.rate, 2)}%`], out.cost != null && ['Cost', `${num(n(s.lost), 1)} × ${money(n(s.pay))}${(n(s.on) || 0) > 0 ? ` × ${num(1 + n(s.on) / 100, 2)}` : ''} = ${money(out.cost)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
