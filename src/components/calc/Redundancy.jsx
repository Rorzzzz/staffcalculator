import { redundancy } from '../../lib/calc/pay.js';
import { money, num } from '../../lib/calc/format.js';
import { todayISO } from '../../data/rates.js';
import { useForm, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

export default function Redundancy() {
  const [s, set] = useForm({ age: '30', years: '10', pay: '500', date: '' });
  const date = s.date || todayISO();
  const out = redundancy({ age: n(s.age), years: n(s.years), weeklyPay: n(s.pay, { allowZero: false }), date });
  const ok = out.status === 'ok';
  const msg = { age: 'Enter age at the redundancy date.', years: 'Enter full years of service.', weeklyPay: 'Enter weekly pay before tax.' };
  const inputs = (
    <>
      <Fields>
        <Field label="Age at redundancy date" value={s.age} onInput={(v) => set({ age: v })} mode="numeric" suffix="years" width="60px" />
        <Field label="Full years of service" sub="Only complete years count" value={s.years} onInput={(v) => set({ years: v })} mode="numeric" suffix="years" width="60px" />
        <Field label="Weekly pay before tax" sub="Average over the last 12 weeks" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="80px" />
      </Fields>
      <Fields><Field label="Redundancy date" sub="Optional – today if blank" type="date" value={s.date} onInput={(v) => set({ date: v })} /></Fields>
      {ok && s.date && s.date < '2026-04-06' && <div class="hint" style={{ marginTop: '-12px' }}>Before 6 April 2026 the weekly cap and maximum were lower – this uses the 2026/27 figures.</div>}
    </>
  );
  const b = ok && out.eligible ? out.breakdown : null;
  const result = (
    <Result label="Statutory redundancy pay" example={!s._touched} value={ok ? money(out.pay, { auto: true }) : null} long
      summary={ok ? (out.eligible ? `${num(out.weeks)} weeks’ pay × ${money(out.weekUsed, { auto: true })}.` : 'At least 2 full years’ service is needed for statutory redundancy pay.') : out.reason || msg[out.missing]}>
      {ok && out.capped && <div class="r-warn">Weekly pay is capped at £{out.rate.weekCap} for redundancies on or after 6 April 2026.</div>}
      {ok && out.eligible && n(s.years) > out.rate.maxYears && <div class="r-warn">Only the last 20 years count.</div>}
      {ok && out.pay >= out.rate.maxPay && <div class="r-accent">This is the statutory maximum of {money(out.rate.maxPay, { auto: true })}.</div>}
      {b && <Steps rows={[b[0.5] && ['Years under 22 (½ week)', `${b[0.5]} × 0.5 = ${num(b[0.5] * 0.5)}`], b[1] && ['Years 22–40 (1 week)', `${b[1]} × 1 = ${b[1]}`], b[1.5] && ['Years 41+ (1½ weeks)', `${b[1.5]} × 1.5 = ${num(b[1.5] * 1.5)}`], ['Total weeks', num(out.weeks)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
