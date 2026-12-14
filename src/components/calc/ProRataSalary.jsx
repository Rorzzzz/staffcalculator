import { proRataSalary } from '../../lib/calc/pay.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, n, Calc, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function ProRataSalary() {
  const [s, set] = useForm({ salary: '30000', ft: '37.5', pt: '22.5' });
  const out = proRataSalary({ ftSalary: n(s.salary, { allowZero: false }), ftHours: n(s.ft, { allowZero: false }), ptHours: n(s.pt, { allowZero: false }) });
  const ok = out.status === 'ok';
  const msg = { ftSalary: 'Enter the full-time salary.', ftHours: 'Enter full-time weekly hours.', ptHours: 'Enter the part-time weekly hours.' };
  const inputs = (
    <>
      <Field label="Full-time salary" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="110px" />
      <Fields>
        <Field label="Full-time hours per week" value={s.ft} onInput={(v) => set({ ft: v })} suffix="hrs" width="70px" />
        <Field label="Part-time hours per week" sub="Or days, if days are the same length" value={s.pt} onInput={(v) => set({ pt: v })} suffix="hrs" width="70px" />
      </Fields>
    </>
  );
  const result = (
    <Result label="Pro rata salary" example={!s._touched} value={ok ? money(out.salary) : null} unit="a year" long
      summary={ok ? `${num(n(s.pt))} of ${num(n(s.ft))} hours = ${num(out.fte, 3)} FTE, before tax.` : msg[out.missing]}>
      {ok && out.fte > 1 && <div class="r-warn">Part-time hours are more than full-time hours.</div>}
      {ok && <Bars rows={[{ label: 'Part-time', value: out.salary, text: num(out.fte * 100, 0) + '%' }, { label: 'Full-time', value: n(s.salary), text: '100%' }]} />}
      {ok && <Steps rows={[['Per month', money(out.month)], ['Per week', money(out.week)], ['Hourly rate (same for both)', money(out.hourly)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
