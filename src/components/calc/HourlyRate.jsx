import { convertPay, minimumWage } from '../../lib/calc/pay.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

const PERIODS = [['Year', 'year'], ['Month', 'month'], ['Week', 'week'], ['Day', 'day'], ['Hour', 'hour']];

export default function HourlyRate() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ amount: '30000', period: 'year', hours: '37.5', days: '5', weeks: '52' });
  const out = convertPay({ amount: n(s.amount, { allowZero: false }), period: s.period, hoursPerWeek: n(s.hours, { allowZero: false }), daysPerWeek: adv ? n(s.days, { allowZero: false }) : 5, weeksPerYear: adv ? n(s.weeks, { allowZero: false }) : 52 });
  const ok = out.status === 'ok';
  const nmw = minimumWage({ age: 21 });
  const toHourly = s.period !== 'hour';
  const msg = { amount: 'Enter an amount.', hoursPerWeek: 'Enter the hours worked each week.', daysPerWeek: 'Enter days per week (up to 7).', weeksPerYear: 'Enter paid weeks a year (up to 52).' };
  const inputs = (
    <>
      <Seg label="I know the pay per" options={PERIODS} value={s.period} onChange={(v) => set({ period: v })} />
      <Field label={'Pay per ' + s.period} prefix="£" value={s.amount} onInput={(v) => set({ amount: v })} width="110px" />
      <Fields>
        <Field label="Hours per week" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hrs" width="70px" />
        {adv && <Field label="Days per week" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />}
        {adv && <Field label="Paid weeks per year" sub="52 for salaried staff" value={s.weeks} onInput={(v) => set({ weeks: v })} suffix="weeks" width="60px" />}
      </Fields>
    </>
  );
  const big = ok ? (toHourly ? money(out.hour) : money(out.year)) : null;
  const result = (
    <Result label={toHourly ? 'Hourly rate' : 'Annual salary'} example={!s._touched} value={big} unit={toHourly ? 'an hour' : 'a year'} long={!toHourly}
      summary={ok ? `Based on ${n(s.hours)} hours a week and ${n(s.weeks)} paid weeks a year, before tax.` : msg[out.missing]}>
      {ok && out.hourExact + 1e-9 < nmw.minRate && <div class="r-warn">That’s below the National Living Wage of £{nmw.minRate.toFixed(2)} an hour for workers aged 21+. Check the <a href="/minimum-wage-calculator">minimum wage calculator</a>.</div>}
      {ok && <Steps title="Pay at a glance" rows={[['Year', money(out.year)], ['Month', money(out.month)], ['Week', money(out.week)], ['Day', money(out.day)], ['Hour', money(out.hour)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
